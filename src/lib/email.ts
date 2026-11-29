import { SendMailClient } from 'zeptomail'
import { renderWelcomeEmail } from '@/emails/welcome'
import { renderPasswordResetEmail } from '@/emails/password-reset'
import { renderVerifyEmail } from '@/emails/verify-email'

// FOU-415 — ZeptoMail's REST API expects the whole Authorization value to be
// `Zoho-enczapikey <key>`, and the SDK passes `token` through verbatim. Envs
// disagree on whether the prefix is stored with the secret, so normalize here
// instead of depending on the shape of a value that cannot be read back.
function zeptoToken(raw: string | undefined): string {
  const key = (raw ?? '').trim()
  return key.startsWith('Zoho-enczapikey ') ? key : `Zoho-enczapikey ${key}`
}


const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3010'
const EMAIL_FROM = process.env.EMAIL_FROM || 'IngredientBot <hello@ingredientbot.com>'

function getMailClient(): SendMailClient | null {
  const apiKey = process.env.ZEPTOMAIL_API_KEY
  if (!apiKey) return null
  return new SendMailClient({ url: 'api.zeptomail.com/', token: zeptoToken(apiKey) })
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

// exported for internal cron routes that need to send custom HTML emails
export async function sendEmail(opts: { to: string; subject: string; html: string }) {
  const client = getMailClient()
  if (!client) {
    // NODE_ENV is 'production' for every built deploy (Vercel prod AND preview both run
    // `next build && next start`) and only 'development' under `next dev` — so this split
    // is "real deploy" vs "local dev server", not "prod env" vs "staging env".
    if (process.env.NODE_ENV !== 'production') {
      // Dev-only fallback — the key is legitimately absent locally; log once and no-op
      // rather than throwing, so local flows (signup, password reset, etc.) still work.
      console.log('[email] ZeptoMail not configured, logging email:')
      console.log(`  To: ${opts.to}`)
      console.log(`  Subject: ${opts.subject}`)
      return { sent: false as const }
    }
    // A built deploy with no API key is a real misconfiguration, not a legitimate no-op.
    // Previously this returned normally, so a missing key made every caller — including
    // Promise.allSettled batches in the cron jobs — see a "fulfilled" promise and report
    // 100% success having sent nothing (sibling-site class of bug, three other sites
    // fixed for the same shape). Throwing lets every existing try/catch and
    // Promise.allSettled call site see this as the failure it is.
    throw new Error('[email] ZEPTOMAIL_API_KEY is not configured')
  }
  const fromMatch = EMAIL_FROM.match(/^(.*?)\s*<(.+?)>$/)
  const fromAddr = fromMatch
    ? { name: fromMatch[1].trim(), address: fromMatch[2].trim() }
    : { address: EMAIL_FROM, name: '' }
  await client.sendMail({
    from: fromAddr,
    to: [{ email_address: { address: opts.to, name: '' } }],
    subject: opts.subject,
    htmlbody: opts.html,
  })
  return { sent: true as const }
}

export async function sendWelcomeEmail(to: string, name: string | null, verifyUrl?: string, unsubscribeUrl?: string) {
  const html = await renderWelcomeEmail({
    name: name || 'there',
    siteUrl: SITE_URL,
    verifyUrl,
    unsubscribeUrl,
  })
  await sendEmail({
    to,
    subject: 'Welcome to IngredientBot!',
    html,
  })
}

export async function sendVerificationEmail(email: string, token: string) {
  const url = `${SITE_URL}/api/auth/verify-email?token=${token}&email=${encodeURIComponent(email)}`
  const html = await renderVerifyEmail({ url, siteName: 'IngredientBot' })
  await sendEmail({
    to: email,
    subject: 'Verify your IngredientBot email',
    html,
  })
}

export async function sendPasswordResetEmail(email: string, token: string) {
  const url = `${SITE_URL}/reset-password?token=${token}`
  const html = await renderPasswordResetEmail({ url, siteName: 'IngredientBot' })
  await sendEmail({
    to: email,
    subject: 'Reset your IngredientBot password',
    html,
  })
}

export async function sendPasswordChangedEmail(email: string, name?: string) {
  const displayName = name || 'there'
  const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;color:#111;">
  <h2>Your password has been changed, ${escapeHtml(displayName)}!</h2>
  <p style="color:#555;">Your IngredientBot password was recently changed.</p>
  <p>If you did not make this change, please contact us immediately.</p>
  <p style="margin-top:24px;">
    <a href="${SITE_URL}/kitchen" style="background:#e57c2c;color:#fff;padding:12px 24px;border-radius:6px;text-decoration:none;font-weight:600;">Go to Kitchen</a>
  </p>
  <p style="margin-top:32px;color:#999;font-size:13px;"><a href="${SITE_URL}" style="color:#999;">ingredientbot.com</a></p>
</body>
</html>`
  await sendEmail({
    to: email,
    subject: 'Your IngredientBot password has been changed',
    html,
  })
}

export async function sendEmailChangeVerificationEmail(toEmail: string, token: string) {
  const url = `${SITE_URL}/api/auth/verify-email-change?token=${token}`
  const escaped = toEmail
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
  const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;color:#111;">
  <h2 style="color:#e57c2c;">Verify your new email address</h2>
  <p style="color:#555;">You requested to change your IngredientBot email to <strong>${escaped}</strong>.</p>
  <p>Click the button below to confirm. This link expires in 1 hour.</p>
  <p style="margin-top:16px;">
    <a href="${url}" style="background:#e57c2c;color:#fff;padding:12px 24px;border-radius:6px;text-decoration:none;font-weight:600;">Confirm Email Change</a>
  </p>
  <p style="margin-top:24px;color:#777;font-size:13px;">If you did not request this change, you can safely ignore this email.</p>
  <p style="margin-top:32px;color:#999;font-size:13px;"><a href="${SITE_URL}" style="color:#999;">ingredientbot.com</a></p>
</body>
</html>`
  await sendEmail({ to: toEmail, subject: 'Confirm your new IngredientBot email address', html })
}

export async function sendAccountDeletedEmail(email: string, name?: string) {
  const displayName = name || 'there'
  const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;color:#111;">
  <h2>Account deleted, ${escapeHtml(displayName)}</h2>
  <p style="color:#555;">Your IngredientBot account has been permanently deleted.</p>
  <p>All your saved recipes have been removed. We hope to cook with you again someday!</p>
  <p style="margin-top:32px;color:#999;font-size:13px;"><a href="${SITE_URL}" style="color:#999;">ingredientbot.com</a></p>
</body>
</html>`
  await sendEmail({
    to: email,
    subject: 'Your IngredientBot account has been deleted',
    html,
  })
}

// Report-an-error notice to ops: REPORT_NOTIFY_EMAIL (support@), else ADMIN_EMAIL. Both unset → skip (the row is already
// saved and visible at /admin/reports; the email is a nudge, not the record).
export async function sendErrorReportNotification(report: {
  kind: 'content' | 'bug'
  pageUrl: string | null
  message: string
  email: string | null
}) {
  const to = process.env.REPORT_NOTIFY_EMAIL?.trim() || process.env.ADMIN_EMAIL
  if (!to) return { sent: false as const }
  const html = `
    <h1>New error report: ${report.kind}</h1>
    <p><strong>Page:</strong> ${report.pageUrl ? escapeHtml(report.pageUrl) : '(not given)'}</p>
    <p><strong>Reporter:</strong> ${report.email ? escapeHtml(report.email) : '(anonymous)'}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(report.message).replace(/\n/g, '<br/>')}</p>
    <p><a href="https://ingredientbot.com/admin/reports">Review in admin &rarr;</a></p>
  `
  return sendEmail({ to, subject: `[ingredientbot.com] Error report: ${report.kind}`, html })
}
