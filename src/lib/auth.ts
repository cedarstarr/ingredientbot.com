import '@/lib/env'
import { headers } from 'next/headers'
import NextAuth, { CredentialsSignin } from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma"
import { logAuditEvent } from "@/lib/audit"
import { authConfig } from "@/lib/auth.config"
import { authLimiter, clientIp } from "@/lib/rate-limit"
import { computeLockoutMinutes, isLockedOut } from "@/lib/login-lockout"

// NextAuth's credentials handler is owned by the auth library and is not covered
// by our per-route limiter wrappers. Rate-limit inside `authorize()` so brute-force
// against /login (POST /api/auth/callback/credentials) is bounded by the same
// authLimiter used by signup / forgot-password / reset-password / password-change.
class RateLimitedError extends CredentialsSignin {
  code = 'RateLimit'
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        // Brute-force guard: 5 attempts/min per IP (shared key with other auth routes,
        // so a brute-forcer cannot move from /login to /forgot-password to evade).
        const hdrs = await headers()
        const ip = clientIp({ headers: hdrs })
        const { success } = await authLimiter.check(`login:${ip}`)
        if (!success) {
          throw new RateLimitedError('Too many sign-in attempts')
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email as string },
        })

        if (!user || !user.password) {
          return null
        }

        // FOU-344: check the account lock BEFORE verifying the password, and
        // fail the same generic way as a wrong password — an attacker must
        // never learn from the response that this account exists or is locked.
        if (isLockedOut(user.lockedUntil)) {
          return null
        }

        const isPasswordValid = await bcrypt.compare(
          credentials.password as string,
          user.password
        )

        if (!isPasswordValid) {
          // Atomic increment: concurrent failed attempts each read the same stale count
          // with read-then-write, so the increments collapse and the lockout never fires —
          // under exactly the parallel requests credential stuffing uses.
          const updated = await prisma.user.update({
            where: { id: user.id },
            data: { failedLoginAttempts: { increment: 1 } },
          })
          const lockMinutes = computeLockoutMinutes(updated.failedLoginAttempts)
          if (lockMinutes) {
            await prisma.user.update({
              where: { id: user.id },
              data: { lockedUntil: new Date(Date.now() + lockMinutes * 60_000) },
            })
          }
          return null
        }

        // Successful login clears any accumulated backoff so a legitimate user
        // who mistyped a password a few times isn't left one step closer to a
        // lock the next time they fail.
        if (user.failedLoginAttempts || user.lockedUntil) {
          await prisma.user.update({
            where: { id: user.id },
            data: { failedLoginAttempts: 0, lockedUntil: null },
          })
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  events: {
    signIn: async ({ user }) => {
      // Without this the IP column is always empty for logins, which is the one
      // row where "where did this come from?" actually gets asked.
      // headers() throws outside a request scope, and a sign-in must never fail
      // because we could not read the caller's IP — logAuditEvent is likewise
      // no-throw by design, so keep the whole read best-effort.
      let ip: string | null = null
      try {
        ip = clientIp({ headers: await headers() })
      } catch { /* no request context — record the login without an IP */ }
      void logAuditEvent(user.id ?? null, 'login', ip)
    },
  },
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id
        const dbUser = await prisma.user.findUnique({
          where: { id: user.id },
          select: { isAdmin: true, emailVerified: true, sessionsRevokedAt: true },
        })
        if (dbUser) {
          if (dbUser.sessionsRevokedAt && token.iat &&
              dbUser.sessionsRevokedAt.getTime() > (token.iat as number) * 1000) {
            return { ...token, invalid: true }
          }
          token.isAdmin = dbUser.isAdmin
          token.emailVerified = dbUser.emailVerified
        }
      }

      if (trigger === "update" && session) {
        const dbUser = await prisma.user.findUnique({
          where: { id: token.id as string },
          select: { isAdmin: true, emailVerified: true, sessionsRevokedAt: true },
        })
        if (dbUser) {
          if (dbUser.sessionsRevokedAt && token.iat &&
              dbUser.sessionsRevokedAt.getTime() > (token.iat as number) * 1000) {
            return { ...token, invalid: true }
          }
          token.isAdmin = dbUser.isAdmin
          token.emailVerified = dbUser.emailVerified
        }
      }

      if (!user && !trigger && token.id) {
        try {
          const dbUser = await prisma.user.findUnique({
            where: { id: token.id as string },
            select: { sessionsRevokedAt: true, isAdmin: true },
          })
          if (dbUser?.sessionsRevokedAt && token.iat &&
              dbUser.sessionsRevokedAt.getTime() > (token.iat as number) * 1000) {
            return { ...token, invalid: true }
          }
          // Re-read isAdmin on the same query so a demotion takes effect on the next
          // request instead of lingering until the token expires.
          if (dbUser) token.isAdmin = dbUser.isAdmin
        } catch {
          // DB query may fail in Edge Runtime; skip gracefully
        }
      }

      return token
    },
    async session({ session, token }) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if ((token as any).invalid) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return { ...session, user: undefined as any, expires: new Date(0).toISOString() }
      }
      if (session.user) {
        session.user.id = token.id as string
        session.user.isAdmin = token.isAdmin as boolean
        session.user.emailVerified = (token.emailVerified as Date | null) ?? null
      }
      return session
    },
  },
})
