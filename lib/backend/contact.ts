import { Resend } from "resend"
import { z } from "zod"
import { createAdminClient } from "@/lib/supabase/admin"

export const contactSubmissionSchema = z.object({
  name: z.string().trim().min(2, "Navn skal være mindst 2 tegn.").max(120),
  email: z.string().trim().email("Indtast en gyldig email.").max(180),
  phone: z.string().trim().max(40).optional().default(""),
  company: z.string().trim().max(160).optional().default(""),
  service: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().min(2, "Skriv en kort besked.").max(4000),
  // Honeypot fields: real visitors never see them. Browsers sometimes autofill a field
  // named "website", so a filled value is treated as spam silently, never as an error.
  website: z.string().max(500).optional().default(""),
  hp_check: z.string().max(500).optional().default(""),
})

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>

export type ContactLead = Omit<ContactSubmissionInput, "website" | "hp_check"> & {
  id: string
  createdAt: string
  status: "new"
  source: string
}

export function createLead(input: ContactSubmissionInput, source = "website"): ContactLead {
  return {
    id: crypto.randomUUID(),
    name: input.name,
    email: input.email,
    phone: input.phone ?? "",
    company: input.company ?? "",
    service: input.service ?? "",
    message: input.message,
    createdAt: new Date().toISOString(),
    status: "new",
    source,
  }
}

export async function saveLead(lead: ContactLead) {
  const supabase = createAdminClient()

  const details = [
    lead.company ? `Virksomhed: ${lead.company}` : "",
    lead.service ? `Service: ${lead.service}` : "",
    lead.message,
  ]
    .filter(Boolean)
    .join("\n")

  const [request, newLead] = await Promise.all([
    supabase.from("contact_requests").insert({
      id: lead.id,
      name: lead.name,
      email: lead.email,
      phone: lead.phone || null,
      message: details || lead.message,
    }),
    supabase.from("leads").insert({
      name: lead.company ? `${lead.name} (${lead.company})` : lead.name,
      email: lead.email,
      phone: lead.phone || null,
      message: details || lead.message,
    }),
  ])

  if (request.error) throw new Error(`Saving contact request failed: ${request.error.message}`)
  if (newLead.error) console.error("Saving lead failed", newLead.error.message)
}

export async function readLeads(): Promise<ContactLead[]> {
  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from("contact_requests")
    .select("id, name, email, phone, message, created_at")
    .order("created_at", { ascending: false })

  if (error) throw new Error(error.message)

  return (data ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone ?? "",
    company: "",
    service: "",
    message: row.message,
    createdAt: row.created_at,
    status: "new" as const,
    source: "website",
  }))
}

const contactRecipient = "info@successcleaningaps.dk"

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

function formatDanishDate(iso: string) {
  return new Intl.DateTimeFormat("da-DK", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Europe/Copenhagen",
  }).format(new Date(iso))
}

function renderLeadEmail(lead: ContactLead) {
  const navy = "#161616"
  const navyDark = "#000000"
  const gold = "#4a6a82"
  const text = "#252D32"
  const muted = "#69757C"
  const border = "#E2E7E8"
  const light = "#F5F7F6"

  const rows: Array<[string, string]> = [
    ["Navn", escapeHtml(lead.name)],
    ["E-mail", `<a href="mailto:${escapeHtml(lead.email)}" style="color:${navy};text-decoration:underline;">${escapeHtml(lead.email)}</a>`],
    [
      "Telefon",
      lead.phone
        ? `<a href="tel:${escapeHtml(lead.phone.replace(/\s+/g, ""))}" style="color:${navy};text-decoration:underline;">${escapeHtml(lead.phone)}</a>`
        : `<span style="color:${muted};">Ikke oplyst</span>`,
    ],
    ["Virksomhed", lead.company ? escapeHtml(lead.company) : `<span style="color:${muted};">Ikke oplyst</span>`],
    ["Service", lead.service ? escapeHtml(lead.service) : `<span style="color:${muted};">Ikke valgt</span>`],
    ["Modtaget", escapeHtml(formatDanishDate(lead.createdAt))],
  ]

  const detailRows = rows
    .map(
      ([label, value], index) => `
        <tr>
          <td style="padding:14px 20px;width:130px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:${muted};vertical-align:top;${index > 0 ? `border-top:1px solid ${border};` : ""}">${label}</td>
          <td style="padding:14px 20px;font-size:15px;color:${text};vertical-align:top;${index > 0 ? `border-top:1px solid ${border};` : ""}">${value}</td>
        </tr>`,
    )
    .join("")

  const message = escapeHtml(lead.message).replace(/\r?\n/g, "<br />")
  const replySubject = encodeURIComponent("Vedr. din henvendelse til Success Cleaning")

  return `<!doctype html>
<html lang="da">
  <body style="margin:0;padding:0;background:${light};font-family:Arial,Helvetica,sans-serif;color:${text};">
    <div style="display:none;max-height:0;overflow:hidden;">Ny henvendelse fra ${escapeHtml(lead.name)} via successcleaningaps.dk</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${light};padding:32px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#FFFFFF;border:1px solid ${border};border-radius:12px;overflow:hidden;">
            <tr>
              <td style="background:${navyDark};padding:28px 32px;">
                <div style="font-size:20px;font-weight:bold;color:#FFFFFF;letter-spacing:0.02em;">Success Cleaning</div>
                <div style="margin-top:4px;font-size:12px;letter-spacing:0.14em;text-transform:uppercase;color:${gold};">Ny henvendelse fra hjemmesiden</div>
              </td>
            </tr>
            <tr>
              <td style="height:3px;background:${gold};line-height:3px;font-size:0;">&nbsp;</td>
            </tr>
            <tr>
              <td style="padding:32px 32px 8px;">
                <h1 style="margin:0;font-size:22px;line-height:1.3;color:${navy};">${escapeHtml(lead.name)} har sendt en forespørgsel</h1>
                <p style="margin:10px 0 0;font-size:15px;line-height:1.6;color:${muted};">Svar direkte på denne mail for at kontakte kunden. Svaret går til ${escapeHtml(lead.email)}.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 32px 0;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${border};border-radius:8px;">
                  ${detailRows}
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 32px 0;">
                <div style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:${muted};margin-bottom:10px;">Besked</div>
                <div style="background:${light};border-left:3px solid ${gold};border-radius:4px;padding:18px 20px;font-size:15px;line-height:1.65;color:${text};">${message}</div>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 32px 32px;">
                <a href="mailto:${escapeHtml(lead.email)}?subject=${replySubject}" style="display:inline-block;background:${navy};color:#FFFFFF;text-decoration:none;font-size:15px;font-weight:bold;padding:13px 24px;border-radius:6px;">Svar kunden</a>
                ${
                  lead.phone
                    ? `<a href="tel:${escapeHtml(lead.phone.replace(/\s+/g, ""))}" style="display:inline-block;margin-left:8px;color:${navy};text-decoration:none;font-size:15px;font-weight:bold;padding:12px 22px;border:1px solid ${navy};border-radius:6px;">Ring op</a>`
                    : ""
                }
              </td>
            </tr>
            <tr>
              <td style="background:${light};border-top:1px solid ${border};padding:18px 32px;font-size:12px;line-height:1.6;color:${muted};">
                Sendt automatisk fra kontaktformularen på successcleaningaps.dk · Kilde: ${escapeHtml(lead.source)} · Ref. ${escapeHtml(lead.id.slice(0, 8))}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`
}

export async function notifyLead(lead: ContactLead) {
  const resendApiKey = process.env.RESEND_API_KEY
  const resendDomain = process.env.RESEND_EMAIL_DOMAIN
  if (!resendApiKey || !resendDomain) {
    throw new Error("Resend email delivery is not configured")
  }

  const resend = new Resend(resendApiKey)
  const { error } = await resend.emails.send({
    from: `Success Cleaning <noreply@${resendDomain}>`,
    to: [contactRecipient],
    replyTo: lead.email,
    subject: `Ny henvendelse: ${lead.name}${lead.company ? ` (${lead.company})` : ""}`,
    html: renderLeadEmail(lead),
    text: [
      "Ny henvendelse fra successcleaningaps.dk",
      "",
      `Navn: ${lead.name}`,
      `Email: ${lead.email}`,
      `Telefon: ${lead.phone || "Ikke oplyst"}`,
      `Virksomhed: ${lead.company || "Ikke oplyst"}`,
      `Service: ${lead.service || "Ikke valgt"}`,
      `Modtaget: ${formatDanishDate(lead.createdAt)}`,
      "",
      "Besked:",
      lead.message,
    ].join("\n"),
  })

  if (error) {
    throw new Error(`Resend delivery failed: ${error.message}`)
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL

  if (webhookUrl) {
    await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        type: "contact.lead.created",
        recipient: contactRecipient,
        lead,
      }),
    })
  }
}
