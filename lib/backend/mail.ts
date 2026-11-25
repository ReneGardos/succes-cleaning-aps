import { Resend } from "resend"
import { createAdminClient } from "@/lib/supabase/admin"
import { defaultSettings, loadMailSettings, resolveBanner, siteBase, type Banner, type MailSettings } from "@/lib/backend/mail-settings"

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

const brand = { navy: "#102D46", gold: "#C6A467", goldText: "#927039", muted: "#697987", border: "#E5E9EC", warm: "#F7F5F0" }

type RenderOptions = { settings?: MailSettings; banner?: Banner | null }

function socialLinks(st: MailSettings) {
  const links = [
    st.facebook_url && ["Facebook", st.facebook_url],
    st.instagram_url && ["Instagram", st.instagram_url],
    st.linkedin_url && ["LinkedIn", st.linkedin_url],
  ].filter(Boolean) as [string, string][]
  if (!links.length) return ""
  return `<div style="margin-top:6px;font-size:12px;">${links.map(([label, url]) => `<a href="${escapeHtml(url)}" style="color:${brand.goldText};text-decoration:none;font-weight:bold;">${label}</a>`).join(" &nbsp;·&nbsp; ")}</div>`
}

/** Professional HTML signature: logo, person, contact details, socials. */
export function signatureHtml(sender: Sender = {}, settings: MailSettings = defaultSettings) {
  const st = settings
  const site = siteBase
  const name = sender.name?.trim() || "Success Cleaning"
  const phone = sender.phone?.trim() || st.company_phone || "+45 50 90 79 07"
  const email = sender.email?.trim() || st.company_email || officeEmail
  const website = st.website || "successcleaningaps.dk"
  const logoCell = st.show_logo
    ? `<td style="padding:16px 20px 0 0;vertical-align:top;"><a href="${site}"><img src="${site}/images/email-logo.png" width="170" height="56" alt="Success Cleaning ApS" style="display:block;border:0;" /></a></td>`
    : ""
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:22px;border-top:2px solid ${brand.gold};padding-top:16px;font-family:Arial,Helvetica,sans-serif;">
<tr>${logoCell}
<td style="padding:16px 0 0 ${st.show_logo ? "20px" : "0"};${st.show_logo ? `border-left:1px solid ${brand.border};` : ""}vertical-align:top;font-size:13px;line-height:1.6;color:#263746;">
<div style="font-size:15px;font-weight:bold;color:${brand.navy};">${escapeHtml(name)}</div>
${sender.title ? `<div style="color:${brand.goldText};font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:bold;">${escapeHtml(sender.title)}</div>` : ""}
${st.tagline ? `<div style="color:${brand.muted};font-size:12px;font-style:italic;margin-top:2px;">${escapeHtml(st.tagline)}</div>` : ""}
<div style="margin-top:6px;">Tlf. <a href="tel:${escapeHtml(phone.replace(/\s+/g, ""))}" style="color:${brand.navy};text-decoration:none;">${escapeHtml(phone)}</a></div>
<div><a href="mailto:${escapeHtml(email)}" style="color:${brand.navy};text-decoration:none;">${escapeHtml(email)}</a></div>
<div><a href="https://${escapeHtml(website.replace(/^https?:\/\//, ""))}" style="color:${brand.navy};text-decoration:none;">${escapeHtml(website.replace(/^https?:\/\//, ""))}</a></div>
<div style="color:${brand.muted};font-size:12px;margin-top:4px;">Success Cleaning ApS${st.address ? ` · ${escapeHtml(st.address)}` : ""}${st.cvr ? ` · CVR ${escapeHtml(st.cvr)}` : ""}</div>
${socialLinks(st)}
</td></tr></table>`
}

export function signatureText(sender: Sender = {}, settings: MailSettings = defaultSettings) {
  const st = settings
  return [
    "",
    st.closing || "Med venlig hilsen",
    sender.name?.trim() || "Success Cleaning",
    sender.title?.trim() || "",
    "Success Cleaning ApS",
    `Tlf. ${sender.phone?.trim() || st.company_phone || "+45 50 90 79 07"}`,
    sender.email?.trim() || st.company_email || officeEmail,
    [st.website, st.address, st.cvr ? `CVR ${st.cvr}` : ""].filter(Boolean).join(" · "),
    st.disclaimer ? `\n${st.disclaimer}` : "",
  ].filter((line, i) => i < 2 || line !== "").join("\n")
}

function bannerHtml(banner: Banner | null | undefined) {
  if (!banner) return ""
  const img = `<img src="${escapeHtml(banner.image_url)}" width="556" alt="${escapeHtml(banner.alt_text || banner.name)}" style="display:block;width:100%;max-width:556px;height:auto;border:0;border-radius:6px;" />`
  return `<div style="margin:24px 0 0;">${banner.link_url ? `<a href="${escapeHtml(banner.link_url)}">${img}</a>` : img}</div>`
}

/** Wraps body text (and optional extra HTML) in the branded layout with signature and banner. */
export function renderHtml(text: string, sender: Sender = {}, extraHtml = "", options: RenderOptions = {}) {
  const st = options.settings ?? defaultSettings
  const body = escapeHtml(text).replace(/\r?\n/g, "<br />")
  const banner = bannerHtml(options.banner)
  const top = st.banner_position === "top" && banner ? `<tr><td style="padding:22px 32px 0;">${banner.replace("margin:24px 0 0;", "margin:0;")}</td></tr>` : ""
  return `<!doctype html><html lang="da"><body style="margin:0;padding:24px 12px;background:${brand.warm};font-family:Arial,Helvetica,sans-serif;color:#263746;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#fff;border:1px solid ${brand.border};border-radius:10px;">
<tr><td style="height:4px;background:${brand.navy};border-radius:10px 10px 0 0;font-size:0;line-height:4px;">&nbsp;</td></tr>
${top}
<tr><td style="padding:30px 32px;font-size:15px;line-height:1.65;">${body}${extraHtml}
<p style="margin:26px 0 0;">${escapeHtml(st.closing || "Med venlig hilsen")}</p>
${signatureHtml(sender, st)}
${st.banner_position !== "top" ? banner : ""}
${st.disclaimer ? `<p style="margin:22px 0 0;font-size:11px;line-height:1.5;color:${brand.muted};">${escapeHtml(st.disclaimer).replace(/\r?\n/g, "<br />")}</p>` : ""}
</td></tr>
</table></td></tr></table></body></html>`
}

type SendInput = { to: string; subject: string; text: string; contactRequestId?: string | null; sentBy?: string | null; sender?: Sender; extraHtml?: string; extraText?: string; bannerId?: string | null }

/** Sends a mail from admin and stores it in the thread. */
export async function sendAdminEmail({ to, subject, text, contactRequestId, sentBy, sender, extraHtml, extraText, bannerId }: SendInput) {
  if (!mailConfigured()) throw new Error("Mail er ikke sat op (RESEND_API_KEY / RESEND_EMAIL_DOMAIN mangler).")
  const domain = process.env.RESEND_EMAIL_DOMAIN!
  const from = `Success Cleaning <kontakt@${domain}>`

  const { settings } = await loadMailSettings()
  const banner = await resolveBanner(bannerId, settings)
  const resend = new Resend(process.env.RESEND_API_KEY)
  const { data, error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: replyAddressFor(contactRequestId),
    subject,
    text: text + (extraText ? `\n\n${extraText}` : "") + "\n" + signatureText(sender, settings),
    html: renderHtml(text, sender, extraHtml, { settings, banner }),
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

