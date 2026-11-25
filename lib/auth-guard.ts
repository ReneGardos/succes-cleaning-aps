import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"

export type Role = "admin" | "employee" | "customer"

/** Returns the signed-in user and role, or redirects. Use in pages. */
export async function requireRolePage(allowed: Role[], next: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect(`/auth/login?next=${encodeURIComponent(next)}`)
  const { data: profile } = await supabase.from("profiles").select("role, full_name").eq("id", user.id).maybeSingle()
  const role = (profile?.role?.toLowerCase() ?? "customer") as Role
  if (!allowed.includes(role)) redirect("/dashboard")
  return { user, role, fullName: (profile?.full_name as string | null) ?? null }
}

/** Throws unless the caller has one of the roles. Use in server actions. */
export async function requireRoleAction(allowed: Role[]) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Ikke logget ind")
  const { data: profile } = await supabase.from("profiles").select("role, full_name").eq("id", user.id).maybeSingle()
  const role = (profile?.role?.toLowerCase() ?? "customer") as Role
  if (!allowed.includes(role)) throw new Error("Ingen adgang")
  return { user, role, fullName: (profile?.full_name as string | null) ?? null }
}
