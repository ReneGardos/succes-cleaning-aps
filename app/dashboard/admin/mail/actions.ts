"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"
import { requireRoleAction } from "@/lib/auth-guard"
import { senderFor, sendAdminEmail } from "@/lib/backend/mail"
import { createAdminClient } from "@/lib/supabase/admin"

const mailSchema = z.object({
  to: z.string().trim().email("Ugyldig modtager-email"),
  subject: z.string().trim().min(1, "Skriv et emne").max(200),
  text: z.string().trim().min(1, "Skriv en besked").max(20000),
  contactRequestId: z.string().trim().max(64).optional(),
  returnTo: z.string().trim().startsWith("/dashboard/admin").optional(),
})

export async function sendMail(formData: FormData) {
  const { user } = await requireRoleAction(["admin"])
  const parsed = mailSchema.safeParse(Object.fromEntries(formData))
  const returnTo = (formData.get("returnTo") as string) || "/dashboard/admin/mail"
  if (!parsed.success) redirect(`${returnTo}?fejl=${encodeURIComponent(parsed.error.issues[0]?.message ?? "Tjek felterne")}`)

  try {
    await sendAdminEmail({
      to: parsed.data.to,
      subject: parsed.data.subject,
      text: parsed.data.text,
      contactRequestId: parsed.data.contactRequestId || null,
      sentBy: user.id,
      sender: await senderFor(user.id, user.email ?? null),
      bannerId: String(formData.get("banner_id") ?? "") || undefined,
    })
  } catch (error) {
    redirect(`${returnTo}?fejl=${encodeURIComponent(error instanceof Error ? error.message : "Mailen blev ikke sendt")}`)
  }
  revalidatePath("/dashboard/admin", "layout")
  redirect(`${returnTo}?sendt=1`)
}

const statuses = ["new", "answered", "customer_replied", "closed"] as const

export async function setRequestStatus(formData: FormData) {
  await requireRoleAction(["admin"])
  const id = String(formData.get("id") ?? "")
  const status = String(formData.get("status") ?? "")
  if (!id || !(statuses as readonly string[]).includes(status)) return
  await createAdminClient().from("contact_requests").update({ status }).eq("id", id)
  revalidatePath("/dashboard/admin", "layout")
}

export async function saveSignature(formData: FormData) {
  const { user } = await requireRoleAction(["admin", "employee"])
  const value = (key: string) => String(formData.get(key) ?? "").trim().slice(0, 120) || null
  await createAdminClient().from("profiles").update({ full_name: value("full_name"), job_title: value("job_title"), phone: value("phone"), updated_at: new Date().toISOString() }).eq("id", user.id)
  revalidatePath("/dashboard/admin/mail")
  redirect("/dashboard/admin/mail?signatur=1")
}
