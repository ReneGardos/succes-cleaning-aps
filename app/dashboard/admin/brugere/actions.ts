"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"
import { requireRoleAction } from "@/lib/auth-guard"
import { createAdminClient } from "@/lib/supabase/admin"
import { siteUrl } from "@/lib/local-seo"
import { sendInviteEmail } from "@/lib/backend/mail"

const roleNames = { customer: "kunde", employee: "medarbejder", admin: "administrator" } as const

const roles = ["customer", "employee", "admin"] as const
const back = "/dashboard/admin/brugere"

export async function setRole(formData: FormData) {
  const { user } = await requireRoleAction(["admin"])
  const id = String(formData.get("id") ?? "")
  const role = String(formData.get("role") ?? "")
  if (!id || !(roles as readonly string[]).includes(role)) return
  if (id === user.id && role !== "admin") redirect(`${back}?fejl=${encodeURIComponent("Du kan ikke fjerne din egen admin-adgang.")}`)
  const db = createAdminClient()
  const { error } = await db.from("profiles").upsert({ id, role }, { onConflict: "id" })
  if (error) redirect(`${back}?fejl=${encodeURIComponent(error.message)}`)
  revalidatePath(back)
  redirect(`${back}?gemt=1`)
}

const inviteSchema = z.object({
  email: z.string().trim().email("Ugyldig email"),
  name: z.string().trim().min(2, "Skriv et navn").max(120),
  phone: z.string().trim().max(40).optional(),
  role: z.enum(roles),
})

export async function inviteUser(formData: FormData) {
  await requireRoleAction(["admin"])
  const parsed = inviteSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) redirect(`${back}?fejl=${encodeURIComponent(parsed.error.issues[0]?.message ?? "Tjek felterne")}`)
  const { email, name, phone, role } = parsed.data
  const db = createAdminClient()
  const next = role === "employee" ? "/medarbejder" : role === "admin" ? "/dashboard/admin" : "/dashboard"
  // Generate the link ourselves and send it via Resend, so it works with the
  // server-side session (no dependency on Supabase email templates).
  const { data, error } = await db.auth.admin.generateLink({ type: "invite", email, options: { data: { full_name: name, role } } })
  if (error || !data.user || !data.properties?.hashed_token) redirect(`${back}?fejl=${encodeURIComponent(`Invitationen blev ikke oprettet: ${error?.message ?? "ukendt fejl"}`)}`)
  const link = `${siteUrl}/auth/confirm?token_hash=${data.properties.hashed_token}&type=invite&next=${encodeURIComponent(`/auth/set-password?next=${next}`)}`
  try {
    await sendInviteEmail(email, name, roleNames[role], link)
  } catch (sendError) {
    redirect(`${back}?fejl=${encodeURIComponent(sendError instanceof Error ? sendError.message : "Invitationen blev ikke sendt")}`)
  }
  await db.from("profiles").upsert({ id: data.user.id, full_name: name, phone: phone || null, role }, { onConflict: "id" })
  revalidatePath(back)
  redirect(`${back}?inviteret=${encodeURIComponent(email)}`)
}
