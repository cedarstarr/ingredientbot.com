import { prisma } from '@/lib/prisma'

const DAY = 24 * 3600 * 1000

/**
 * Delete append-only rows past their useful life (FOU-963). Called from the daily
 * welcome-drip cron rather than a new cron route: one fewer vercel.json entry, and the
 * caller wraps it so a retention failure can never fail the email job.
 * chose 365d for audit_logs (security trail) vs 90d for operational logs.
 */
export async function pruneStaleRows(now = new Date()) {
  const ago = (days: number) => new Date(now.getTime() - days * DAY)
  const [aiCallLogs, jobRuns, auditLogs, recipeCaches, resetTokens, verificationTokens] =
    await Promise.all([
      prisma.aICallLog.deleteMany({ where: { createdAt: { lt: ago(90) } } }),
      prisma.jobRun.deleteMany({ where: { startedAt: { lt: ago(90) } } }),
      prisma.auditLog.deleteMany({ where: { createdAt: { lt: ago(365) } } }),
      prisma.recipeCache.deleteMany({ where: { lastHitAt: { lt: ago(60) } } }),
      prisma.passwordResetToken.deleteMany({ where: { expires: { lt: now } } }),
      prisma.verificationToken.deleteMany({ where: { expires: { lt: now } } }),
    ])
  return {
    aiCallLogs: aiCallLogs.count,
    jobRuns: jobRuns.count,
    auditLogs: auditLogs.count,
    recipeCaches: recipeCaches.count,
    resetTokens: resetTokens.count,
    verificationTokens: verificationTokens.count,
  }
}
