import { Resend } from "resend"
import { createAdminClient } from "@/lib/supabase/admin"

export const officeEmail = "info@successcleaningaps.dk"

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;")
}

/** Where customer replies should go: the Resend inbound address (threaded) or the office mailbox. */
export function replyAddressFor(contactRequestId?: string | null) {
  const inbound = process.env.RESEND_INBOUND_DOMAIN
  if (inbound && contactRequestId) return `svar+${contactRequestId}@${inbound}`
  if (inbound) return `svar@${inbound}`
  return officeEmail
}

export function mailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.RESEND_EMAIL_DOMAIN)
}

export function inboundConfigured() {
  return Boolean(process.env.RESEND_INBOUND_DOMAIN && process.env.RESEND_WEBHOOK_SECRET)
}

function renderHtml(text: string, senderName: string) {
  const body = escapeHtml(text).replace(/\r?\n/g, "<br />")
  return `<!doctype html><html lang="da"><body style="margin:0;padding:24px;background:#f5f7f6;font-family:Arial,Helvetica,sans-serif;color:#252d32;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fff;border:1px solid #e2e7e8;border-radius:10px;">
<tr><td style="padding:28px 30px;font-size:15px;line-height:1.65;">${body}
<p style="margin:28px 0 0;">Med venlig hilsen<br /><strong>${escapeHtml(senderName)}</strong><br />Success Cleaning ApS</p></td></tr>
<tr><td style="padding:16px 30px;border-top:1px solid #e2e7e8;font-size:12px;color:#69757c;">Success Cleaning ApS · Tingvejen 14, 8600 Silkeborg · +45 50 90 79 07 · successcleaningaps.dk</td></tr>
</table></td></tr></table></body></html>`
}

type SendInput = { to: string; subject: string; text: string; contactRequestId?: string | null; sentBy?: string | null; senderName?: string | null }

/** Sends a mail from admin and stores it in the thread. */
export async function sendAdminEmail({ to, subject, text, contactRequestId, sentBy, senderName }: SendInput) {
  if (!mailConfigured()) throw new Error("Mail er ikke sat op (RESEND_API_KEY / RESEND_EMAIL_DOMAIN mangler).")
  const domain = process.env.RESEND_EMAIL_DOMAIN!
  const from = `Success Cleaning <kontakt@${domain}>`
  const name = senderName?.trim() || "Success Cleaning"
  const signature = `\n\nMed venlig hilsen\n${name}\nSuccess Cleaning ApS\n+45 50 90 79 07`

  const resend = new Resend(process.env.RESEND_API_KEY)
  const { data, error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: replyAddressFor(contactRequestId),
    subject,
    text: text + signature,
    html: renderHtml(text, name),
  })
  if (error) throw new Error(`Mailen blev ikke sendt: ${error.message}`)

  const db = createAdminClient()
  const { error: saveError } = await db.from("email_messages").insert({
    contact_request_id: contactRequestId ?? null,
    direction: "outbound",
    from_email: from,
    to_email: to,
    subject,
    body_text: text,
    provider_id: data?.id ?? null,
    sent_by: sentBy ?? null,
    read_at: new Date().toISOString(),
  })
  if (saveError) console.error("Sent mail not stored", saveError.message)
  if (contactRequestId) await db.from("contact_requests").update({ status: "answered" }).eq("id", contactRequestId)
  return { id: data?.id ?? null, stored: !saveError }
}

/** Short notice to the office when a customer replies. */
export async function notifyOfficeOfReply(fromEmail: string, subject: string, threadUrl: string) {
  if (!mailConfigured()) return
  const resend = new Resend(process.env.RESEND_API_KEY)
  await resend.emails.send({
    from: `Success Cleaning <noreply@${process.env.RESEND_EMAIL_DOMAIN}>`,
    to: [officeEmail],
    subject: `Nyt svar fra ${fromEmail}: ${subject}`,
    text: `${fromEmail} har svaret på en mail.\n\nLæs og svar i admin: ${threadUrl}`,
  })
}

/** Invitation with a link to choose a password. */
export async function sendInviteEmail(to: string, name: string, roleName: string, link: string) {
  if (!mailConfigured()) throw new Error("Mail er ikke sat op (RESEND_API_KEY / RESEND_EMAIL_DOMAIN mangler).")
  const resend = new Resend(process.env.RESEND_API_KEY)
  const firstName = name.split(" ")[0]
  const text = `Hej ${firstName}\n\nDu er blevet oprettet som ${roleName} på Success Cleanings portal. Klik på linket for at vælge din adgangskode:\n\n${link}\n\nLinket virker i 24 timer.`
  const { error } = await resend.emails.send({
    from: `Success Cleaning <noreply@${process.env.RESEND_EMAIL_DOMAIN}>`,
    to: [to],
    replyTo: officeEmail,
    subject: "Din adgang til Success Cleaning",
    text,
    html: renderHtml(`Hej ${firstName}\n\nDu er blevet oprettet som ${roleName} på Success Cleanings portal. Brug knappen herunder til at vælge din adgangskode. Linket virker i 24 timer.`, "Success Cleaning").replace(
      "<p style=\"margin:28px 0 0;\">",
      `<p style="margin:24px 0 0;"><a href="${escapeHtml(link)}" style="display:inline-block;background:#161616;color:#fff;text-decoration:none;font-weight:bold;padding:13px 24px;border-radius:6px;">Vælg adgangskode</a></p><p style="margin:28px 0 0;">`,
    ),
  })
  if (error) throw new Error(`Invitationen blev ikke sendt: ${error.message}`)
}
