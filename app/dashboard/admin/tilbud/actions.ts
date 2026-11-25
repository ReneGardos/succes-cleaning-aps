"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { requireRoleAction } from "@/lib/auth-guard"
import { createAdminClient } from "@/lib/supabase/admin"
import { button, senderFor, sendAdminEmail } from "@/lib/backend/mail"
import { defaultIntro, defaultTerms, kr, loadQuote, totals, type QuoteLine } from "@/lib/backend/quotes"
import { siteUrl } from "@/lib/local-seo"

const text = (formData: FormData, key: string) => String(formData.get(key) ?? "").trim()
const editor = (id: string) => `/dashboard/admin/tilbud/${id}`
const in30Days = () => new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10)

export async function createQuote(formData: FormData) {
  const { user } = await requireRoleAction(["admin"])
  const db = createAdminClient()
  const requestId = text(formData, "contactRequestId")
  let prefill: Record<string, unknown> = {}
  if (requestId) {
    const { data: request } = await db.from("contact_requests").select("name, email, phone, message").eq("id", requestId).maybeSingle()
    if (request) {
      const company = String(request.message ?? "").match(/Virksomhed: (.+)/)?.[1] ?? null
      prefill = { recipient_name: request.name, recipient_email: request.email, recipient_phone: request.phone, recipient_company: company, contact_request_id: requestId }
    }
  }
  const { data, error } = await db
    .from("quotes")
    .insert({ status: "draft", title: "Tilbud på erhvervsrengøring", intro: defaultIntro, terms: defaultTerms, valid_until: in30Days(), billing: "monthly", vat_rate: 25, created_by: user.id, ...prefill })
    .select("id")
    .single()
  if (error || !data) redirect(`/dashboard/admin/tilbud?fejl=${encodeURIComponent(error?.message ?? "Tilbuddet blev ikke oprettet")}`)
  await db.from("quote_line_items").insert({ quote_id: data.id, description: "Ugentlig rengøring af kontor, køkken og toiletter", quantity: 1, unit: "md.", unit_price: 0, position: 0 })
  redirect(editor(data.id))
}

function readLines(formData: FormData): QuoteLine[] {
  const descriptions = formData.getAll("line_description").map(String)
  const quantities = formData.getAll("line_quantity").map(String)
  const units = formData.getAll("line_unit").map(String)
  const prices = formData.getAll("line_price").map(String)
  // Number inputs always submit dot decimals ("1250.5"); also accept a typed comma.
  const num = (v: string) => Number(v.replace(/\s/g, "").replace(",", ".")) || 0
  return descriptions
    .map((description, i) => ({ description: description.trim(), quantity: num(quantities[i] ?? "1") || 1, unit: (units[i] ?? "stk").trim() || "stk", unit_price: num(prices[i] ?? "0"), position: i }))
    .filter((l) => l.description)
}

async function persist(id: string, formData: FormData) {
  const db = createAdminClient()
  const lines = readLines(formData)
  const vatRate = Number(text(formData, "vat_rate")) || 25
  const { subtotal } = totals(lines, vatRate)
  const { error } = await db
    .from("quotes")
    .update({
      title: text(formData, "title") || null,
      recipient_name: text(formData, "recipient_name") || null,
      recipient_company: text(formData, "recipient_company") || null,
      recipient_email: text(formData, "recipient_email") || null,
      recipient_phone: text(formData, "recipient_phone") || null,
      recipient_address: text(formData, "recipient_address") || null,
      recipient_cvr: text(formData, "recipient_cvr") || null,
      intro: text(formData, "intro") || null,
      terms: text(formData, "terms") || null,
      notes: text(formData, "notes") || null,
      billing: text(formData, "billing") === "one_time" ? "one_time" : "monthly",
      vat_rate: vatRate,
      valid_until: text(formData, "valid_until") || null,
      total: subtotal,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
  if (error) return error.message
  await db.from("quote_line_items").delete().eq("quote_id", id)
  if (lines.length) {
    const { error: lineError } = await db.from("quote_line_items").insert(lines.map((l) => ({ ...l, quote_id: id })))
    if (lineError) return lineError.message
  }
  return null
}

export async function saveQuote(formData: FormData) {
  await requireRoleAction(["admin"])
  const id = text(formData, "id")
  const intent = text(formData, "intent")
  const problem = await persist(id, formData)
  if (problem) redirect(`${editor(id)}?fejl=${encodeURIComponent(problem)}`)
  revalidatePath("/dashboard/admin/tilbud")
  if (intent === "add_line") redirect(`${editor(id)}?linjer=${Number(text(formData, "extra_lines") || "0") + 1}#linjer`)
  redirect(`${editor(id)}?gemt=1`)
}

export async function sendQuote(formData: FormData) {
  const { user } = await requireRoleAction(["admin"])
  const id = text(formData, "id")
  const problem = await persist(id, formData)
  if (problem) redirect(`${editor(id)}?fejl=${encodeURIComponent(problem)}`)
  const quote = await loadQuote(id)
  if (!quote) redirect("/dashboard/admin/tilbud")
  if (!quote.recipient_email) redirect(`${editor(id)}?fejl=${encodeURIComponent("Udfyld kundens email før du sender.")}`)
  if (!quote.lines.length) redirect(`${editor(id)}?fejl=${encodeURIComponent("Tilføj mindst én linje.")}`)

  const link = `${siteUrl}/t/${quote.public_token}`
  const { subtotal } = totals(quote.lines, quote.vat_rate)
  const firstName = (quote.recipient_name ?? "").split(" ")[0]
  const message = text(formData, "message") || `Hej${firstName ? ` ${firstName}` : ""}\n\nTak for en god dialog. Hermed vores tilbud på ${quote.title?.toLowerCase() ?? "rengøring"}.\n\nI kan se hele tilbuddet og acceptere det direkte via knappen herunder. Tilbuddet kan også gemmes som PDF.`
  const summary = `Tilbud nr. ${quote.quote_number} · ${kr(subtotal)} ekskl. moms${quote.billing === "one_time" ? "" : " pr. måned"}`
  try {
    await sendAdminEmail({
      to: quote.recipient_email!,
      subject: `Tilbud nr. ${quote.quote_number} fra Success Cleaning`,
      text: message,
      extraHtml: `<p style="margin:22px 0 0;padding:14px 16px;background:#f5f7f6;border-left:3px solid #b8913f;font-size:14px;">${summary}</p>${button(link, "Se og acceptér tilbuddet")}`,
      extraText: `${summary}\nSe og acceptér tilbuddet: ${link}`,
      contactRequestId: quote.contact_request_id,
      sentBy: user.id,
      sender: await senderFor(user.id, user.email ?? null),
      bannerId: text(formData, "banner_id") || undefined,
    })
  } catch (error) {
    redirect(`${editor(id)}?fejl=${encodeURIComponent(error instanceof Error ? error.message : "Tilbuddet blev ikke sendt")}`)
  }
  await createAdminClient().from("quotes").update({ status: "sent", sent_at: new Date().toISOString() }).eq("id", id)
  revalidatePath("/dashboard/admin", "layout")
  redirect(`${editor(id)}?sendt=1`)
}

export async function duplicateQuote(formData: FormData) {
  const { user } = await requireRoleAction(["admin"])
  const source = await loadQuote(text(formData, "id"))
  if (!source) redirect("/dashboard/admin/tilbud")
  const db = createAdminClient()
  const { data } = await db
    .from("quotes")
    .insert({
      status: "draft", title: source.title, intro: source.intro, terms: source.terms, billing: source.billing, vat_rate: source.vat_rate, total: source.total,
      recipient_name: source.recipient_name, recipient_company: source.recipient_company, recipient_email: source.recipient_email, recipient_phone: source.recipient_phone,
      recipient_address: source.recipient_address, recipient_cvr: source.recipient_cvr, valid_until: in30Days(), created_by: user.id,
    })
    .select("id")
    .single()
  if (!data) redirect("/dashboard/admin/tilbud")
  if (source.lines.length) await db.from("quote_line_items").insert(source.lines.map(({ description, quantity, unit, unit_price, position }) => ({ quote_id: data.id, description, quantity, unit, unit_price, position })))
  redirect(editor(data.id))
}

export async function setQuoteStatus(formData: FormData) {
  await requireRoleAction(["admin"])
  const id = text(formData, "id")
  const status = text(formData, "status")
  if (!["draft", "sent", "accepted", "declined", "expired"].includes(status)) return
  await createAdminClient().from("quotes").update({ status, ...(status === "accepted" ? { accepted_at: new Date().toISOString() } : {}) }).eq("id", id)
  revalidatePath("/dashboard/admin/tilbud")
  redirect(`${editor(id)}?gemt=1`)
}

export async function deleteQuote(formData: FormData) {
  await requireRoleAction(["admin"])
  const id = text(formData, "id")
  const db = createAdminClient()
  await db.from("quote_line_items").delete().eq("quote_id", id)
  await db.from("quotes").delete().eq("id", id)
  revalidatePath("/dashboard/admin/tilbud")
  redirect("/dashboard/admin/tilbud?slettet=1")
}
