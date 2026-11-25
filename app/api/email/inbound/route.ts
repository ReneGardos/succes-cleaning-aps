import { createHmac, timingSafeEqual } from "node:crypto"
import { NextRequest, NextResponse } from "next/server"
import { createAdminClient } from "@/lib/supabase/admin"
import { notifyOfficeOfReply } from "@/lib/backend/mail"
import { siteUrl } from "@/lib/local-seo"

export const runtime = "nodejs"

/** Verifies a Resend (Svix) webhook signature. */
function verifySignature(body: string, headers: Headers, secret: string) {
  const id = headers.get("svix-id")
  const timestamp = headers.get("svix-timestamp")
  const signatures = headers.get("svix-signature")
  if (!id || !timestamp || !signatures) return false
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 5 * 60) return false
  const key = Buffer.from(secret.replace(/^whsec_/, ""), "base64")
  const expected = createHmac("sha256", key).update(`${id}.${timestamp}.${body}`).digest()
  return signatures.split(" ").some((entry) => {
    const [, sig] = entry.split(",")
    if (!sig) return false
    const given = Buffer.from(sig, "base64")
    return given.length === expected.length && timingSafeEqual(given, expected)
  })
}

const uuidPattern = /svar\+([0-9a-f-]{36})@/i

function bareAddress(value: string) {
  const match = value.match(/<([^>]+)>/)
  return (match ? match[1] : value).trim().toLowerCase()
}

export async function POST(request: NextRequest) {
  const secret = process.env.RESEND_WEBHOOK_SECRET
  const apiKey = process.env.RESEND_API_KEY
  if (!secret || !apiKey) return NextResponse.json({ message: "Inbound mail er ikke sat op" }, { status: 503 })

  const raw = await request.text()
  if (!verifySignature(raw, request.headers, secret)) return NextResponse.json({ message: "Ugyldig signatur" }, { status: 401 })

  const event = JSON.parse(raw) as { type?: string; data?: { email_id?: string; from?: string; to?: string[]; subject?: string } }
  if (event.type !== "email.received" || !event.data?.email_id) return NextResponse.json({ ok: true })

  // The webhook only carries metadata; fetch the content.
  const response = await fetch(`https://api.resend.com/emails/receiving/${event.data.email_id}`, {
    headers: { Authorization: `Bearer ${apiKey}` },
  })
  if (!response.ok) return NextResponse.json({ message: "Kunne ikke hente mailen" }, { status: 502 })
  const email = (await response.json()) as { from?: string; to?: string[]; subject?: string; text?: string; html?: string; created_at?: string }

  const fromEmail = bareAddress(email.from ?? event.data.from ?? "")
  const recipients = [...(email.to ?? []), ...(event.data.to ?? [])].join(" ")
  const db = createAdminClient()

  let requestId = recipients.match(uuidPattern)?.[1] ?? null
  if (!requestId && fromEmail) {
    const { data: latest } = await db.from("contact_requests").select("id").ilike("email", fromEmail).order("created_at", { ascending: false }).limit(1).maybeSingle()
    requestId = latest?.id ? String(latest.id) : null
  }

  const { error } = await db.from("email_messages").upsert(
    {
      contact_request_id: requestId,
      direction: "inbound",
      from_email: fromEmail,
      to_email: recipients.slice(0, 500),
      subject: email.subject ?? event.data.subject ?? "(uden emne)",
      body_text: email.text ?? null,
      body_html: email.html ?? null,
      provider_id: event.data.email_id,
    },
    { onConflict: "provider_id", ignoreDuplicates: true },
  )
  if (error) {
    console.error("Inbound mail not stored", error.message)
    return NextResponse.json({ message: "Kunne ikke gemme mailen" }, { status: 500 })
  }
  if (requestId) await db.from("contact_requests").update({ status: "customer_replied" }).eq("id", requestId)

  await notifyOfficeOfReply(fromEmail, email.subject ?? "", requestId ? `${siteUrl}/dashboard/admin/mail/${requestId}` : `${siteUrl}/dashboard/admin/mail`).catch(() => {})
  return NextResponse.json({ ok: true })
}
