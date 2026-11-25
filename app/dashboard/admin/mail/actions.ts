"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"
import { requireRoleAction } from "@/lib/auth-guard"
import { sendAdminEmail } from "@/lib/backend/mail"
import { createAdminClient } from "@/lib/supabase/admin"

const mailSchema = z.object({
  to: z.string().trim().email("Ugyldig modtager-email"),
  subject: z.string().trim().min(1, "Skriv et emne").max(200),
  text: z.string().trim().min(1, "Skriv en besked").max(20000),
  contactRequestId: z.string().trim().max(64).optional(),
  returnTo: z.string().trim().startsWith("/dashboard/admin").optional(),
})

export async function sendMail(formData: FormData) {
  const { user, fullName } = await requireRoleAction(["admin"])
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
      senderName: fullName,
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
