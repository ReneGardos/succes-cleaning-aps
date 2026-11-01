import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { Resend } from "resend"
import { z } from "zod"

export const contactSubmissionSchema = z.object({
  name: z.string().trim().min(2, "Navn skal være mindst 2 tegn.").max(120),
  email: z.string().trim().email("Indtast en gyldig email.").max(180),
  phone: z.string().trim().max(40).optional().default(""),
  company: z.string().trim().max(160).optional().default(""),
  service: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().min(10, "Beskeden skal være mindst 10 tegn.").max(4000),
  website: z.string().trim().max(0).optional().default(""),
})

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>

export type ContactLead = Omit<ContactSubmissionInput, "website"> & {
  id: string
  createdAt: string
  status: "new"
  source: string
}

const dataDirectory = process.env.CONTACT_DATA_DIR ?? path.join(process.cwd(), "data")
const leadsFile = path.join(dataDirectory, "contact-leads.json")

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
  await mkdir(dataDirectory, { recursive: true })

  const existing = await readLeads()
  existing.unshift(lead)

  await writeFile(leadsFile, `${JSON.stringify(existing, null, 2)}\n`, "utf8")
}

export async function readLeads(): Promise<ContactLead[]> {
  try {
    const file = await readFile(leadsFile, "utf8")
    const parsed = JSON.parse(file)

    return Array.isArray(parsed) ? parsed : []
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return []
    }

    throw error
  }
}

const contactRecipient = "info@successcleaningaps.dk"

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
    subject: `Ny kontaktformular: ${lead.name}`,
    text: [
      `Navn: ${lead.name}`,
      `Email: ${lead.email}`,
      `Telefon: ${lead.phone || "Ikke oplyst"}`,
      `Virksomhed: ${lead.company || "Ikke oplyst"}`,
      `Service: ${lead.service || "Ikke valgt"}`,
      "",
      lead.message,
    ].join("\\n"),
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
