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

export type Sender = { name?: string | null; title?: string | null; phone?: string | null; email?: string | null }

const brand = { navy: "#161f2b", gold: "#b8913f", muted: "#69757c", border: "#e2e7e8" }
const companyPhone = "+45 50 90 79 07"

/** Professional HTML signature: logo, person, contact details. */
export function signatureHtml(sender: Sender = {}) {
  const site = "https://www.successcleaningaps.dk"
  const name = sender.name?.trim() || "Success Cleaning"
  const phone = sender.phone?.trim() || companyPhone
  const email = sender.email?.trim() || officeEmail
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:28px;border-top:2px solid ${brand.gold};padding-top:18px;font-family:Arial,Helvetica,sans-serif;">
<tr><td style="padding:16px 20px 0 0;vertical-align:top;"><a href="${site}"><img src="${site}/images/email-logo.png" width="170" height="56" alt="Success Cleaning ApS" style="display:block;border:0;" /></a></td>
<td style="padding:16px 0 0 20px;border-left:1px solid ${brand.border};vertical-align:top;font-size:13px;line-height:1.6;color:#252d32;">
<div style="font-size:15px;font-weight:bold;color:${brand.navy};">${escapeHtml(name)}</div>
${sender.title ? `<div style="color:${brand.gold};font-size:12px;letter-spacing:.06em;text-transform:uppercase;font-weight:bold;">${escapeHtml(sender.title)}</div>` : ""}
<div style="margin-top:6px;">Tlf. <a href="tel:${escapeHtml(phone.replace(/\s+/g, ""))}" style="color:${brand.navy};text-decoration:none;">${escapeHtml(phone)}</a></div>
<div><a href="mailto:${escapeHtml(email)}" style="color:${brand.navy};text-decoration:none;">${escapeHtml(email)}</a></div>
<div><a href="${site}" style="color:${brand.navy};text-decoration:none;">successcleaningaps.dk</a></div>
<div style="color:${brand.muted};font-size:12px;margin-top:4px;">Success Cleaning ApS · Tingvejen 14, 8600 Silkeborg</div>
</td></tr></table>`
}

export function signatureText(sender: Sender = {}) {
  return [
    "",
    "Med venlig hilsen",
    sender.name?.trim() || "Success Cleaning",
    sender.title?.trim() || "",
    "Success Cleaning ApS",
    `Tlf. ${sender.phone?.trim() || companyPhone}`,
    sender.email?.trim() || officeEmail,
    "successcleaningaps.dk · Tingvejen 14, 8600 Silkeborg",
  ].filter((line, i) => i < 2 || line !== "").join("\n")
}

/** Wraps body text (and optional extra HTML) in the branded layout with signature. */
export function renderHtml(text: string, sender: Sender = {}, extraHtml = "") {
  const body = escapeHtml(text).replace(/\r?\n/g, "<br />")
  return `<!doctype html><html lang="da"><body style="margin:0;padding:24px 12px;background:#f5f7f6;font-family:Arial,Helvetica,sans-serif;color:#252d32;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#fff;border:1px solid ${brand.border};border-radius:10px;">
<tr><td style="height:4px;background:${brand.navy};border-radius:10px 10px 0 0;font-size:0;line-height:4px;">&nbsp;</td></tr>
<tr><td style="padding:30px 32px;font-size:15px;line-height:1.65;">${body}${extraHtml}
<p style="margin:26px 0 0;">Med venlig hilsen</p>
${signatureHtml(sender)}</td></tr>
</table></td></tr></table></body></html>`
}

type SendInput = { to: string; subject: string; text: string; contactRequestId?: string | null; sentBy?: string | null; sender?: Sender; extraHtml?: string; extraText?: string }

/** Sends a mail from admin and stores it in the thread. */
export async function sendAdminEmail({ to, subject, text, contactRequestId, sentBy, sender, extraHtml, extraText }: SendInput) {
  if (!mailConfigured()) throw new Error("Mail er ikke sat op (RESEND_API_KEY / RESEND_EMAIL_DOMAIN mangler).")
  const domain = process.env.RESEND_EMAIL_DOMAIN!
  const from = `Success Cleaning <kontakt@${domain}>`

  const resend = new Resend(process.env.RESEND_API_KEY)
  const { data, error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: replyAddressFor(contactRequestId),
    subject,
    text: text + (extraText ? `\n\n${extraText}` : "") + "\n" + signatureText(sender),
    html: renderHtml(text, sender, extraHtml),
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

/** Big call-to-action button for emails. */
export function button(href: string, label: string) {
  return `<p style="margin:26px 0 4px;"><a href="${escapeHtml(href)}" style="display:inline-block;background:${brand.navy};color:#fff;text-decoration:none;font-weight:bold;padding:14px 26px;border-radius:6px;">${escapeHtml(label)}</a></p>`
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
    html: renderHtml(`Hej ${firstName}\n\nDu er blevet oprettet som ${roleName} på Success Cleanings portal. Brug knappen herunder til at vælge din adgangskode. Linket virker i 24 timer.`, {}, button(link, "Vælg adgangskode")),
  })
  if (error) throw new Error(`Invitationen blev ikke sendt: ${error.message}`)
}

/** Signature details for the signed-in person. */
export async function senderFor(userId: string, email: string | null): Promise<Sender> {
  const { data } = await createAdminClient().from("profiles").select("full_name, job_title, phone").eq("id", userId).maybeSingle()
  return { name: data?.full_name || null, title: data?.job_title || null, phone: data?.phone || null, email: email && email.endsWith("@successcleaningaps.dk") ? email : null }
}

