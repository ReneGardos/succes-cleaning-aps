import { createAdminClient } from "@/lib/supabase/admin"

export type Person = { id: string; email: string; name: string; role: string; phone: string | null; createdAt: string; lastSignIn: string | null; confirmed: boolean }

/** All login users with their profile (role, name). */
export async function listPeople(): Promise<{ people: Person[]; error: string | null }> {
  const db = createAdminClient()
  const { data: usersPage, error } = await db.auth.admin.listUsers({ page: 1, perPage: 500 })
  if (error) return { people: [], error: error.message }
  const { data: profiles } = await db.from("profiles").select("id, full_name, role, phone")
  const byId = new Map((profiles ?? []).map((p) => [String(p.id), p]))
  const people = usersPage.users.map((u) => {
    const p = byId.get(u.id)
    return {
      id: u.id,
      email: u.email ?? "",
      name: (p?.full_name as string | null) || (u.user_metadata?.full_name as string | undefined) || u.email || "Uden navn",
      role: String(p?.role ?? u.user_metadata?.role ?? "customer").toLowerCase(),
      phone: (p?.phone as string | null) ?? null,
      createdAt: u.created_at,
      lastSignIn: u.last_sign_in_at ?? null,
      confirmed: Boolean(u.email_confirmed_at),
    }
  })
  people.sort((a, b) => a.name.localeCompare(b.name, "da"))
  return { people, error: null }
}

export async function listStaff() {
  const { people, error } = await listPeople()
  return { staff: people.filter((p) => p.role === "employee" || p.role === "admin"), error }
}
