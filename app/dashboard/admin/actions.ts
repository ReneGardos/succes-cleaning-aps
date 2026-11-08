"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/lib/supabase/server"
import { createAdminClient } from "@/lib/supabase/admin"

const statusOptions = {
  leads: ["new", "contacted", "qualified", "quoted", "won", "lost"],
  quotes: ["draft", "sent", "accepted", "declined", "expired"],
  jobs: ["scheduled", "in_progress", "completed", "cancelled"],
} as const

const deletable = ["contact_requests", "leads", "quotes", "jobs"] as const

type StatusTable = keyof typeof statusOptions

async function requireAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Ikke logget ind")
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle()
  if (profile?.role?.toLowerCase() !== "admin") throw new Error("Ingen adgang")
}

export async function updateStatus(table: StatusTable, id: string, status: string) {
  await requireAdmin()
  if (!(table in statusOptions) || !(statusOptions[table] as readonly string[]).includes(status)) {
    return { ok: false, message: "Ugyldig status" }
  }
  const { error } = await createAdminClient().from(table).update({ status, updated_at: new Date().toISOString() }).eq("id", id)
  if (error) return { ok: false, message: error.message }
  revalidatePath("/dashboard/admin", "layout")
  return { ok: true }
}

export async function deleteRecord(table: (typeof deletable)[number], id: string) {
  await requireAdmin()
  if (!(deletable as readonly string[]).includes(table)) return { ok: false, message: "Ugyldig tabel" }
  const { error } = await createAdminClient().from(table).delete().eq("id", id)
  if (error) return { ok: false, message: error.message }
  revalidatePath("/dashboard/admin", "layout")
  return { ok: true }
}
