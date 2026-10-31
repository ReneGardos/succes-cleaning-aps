import Link from "next/link"
import { notFound, redirect } from "next/navigation"
import { ArrowLeft, Plus } from "lucide-react"
import { createClient } from "@/lib/supabase/server"

const content = {
  kunder: { title: "Kunder", intro: "Kundeprofiler og kontaktoplysninger samlet ét sted.", table: "profiles", action: "Ny kunde" },
  foresporgsler: { title: "Forespørgsler", intro: "Følg nye henvendelser fra potentielle og eksisterende kunder.", table: "contact_submissions", action: "Ny forespørgsel" },
  opgaver: { title: "Opgaver", intro: "Planlæg og følg rengøringsopgaver på tværs af teamet.", table: "jobs", action: "Ny opgave" },
  leads: { title: "Leads", intro: "Følg potentielle kunder fra første henvendelse til tilbud.", table: "leads", action: "Nyt lead" },
} as const

export default async function AdminWorkspace({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  const page = content[section as keyof typeof content]
  if (!page) notFound()
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect(`/auth/login?next=/dashboard/admin/${section}`)
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle()
  const isAdmin = profile?.role?.toLowerCase() === "admin" || user.user_metadata?.role?.toLowerCase() === "admin" || user.app_metadata?.role?.toLowerCase() === "admin" || user.user_metadata?.is_admin === true
  if (!isAdmin) redirect("/dashboard")
  const { count } = await supabase.from(page.table).select("id", { count: "exact", head: true })

  return <main className="admin-shell"><div className="admin-workspace"><Link href="/dashboard/admin" className="admin-back"><ArrowLeft className="size-4" /> Tilbage til overblik</Link><p className="admin-eyebrow">Administration / {page.title}</p><div className="admin-workspace-heading"><div><h1>{page.title}</h1><p>{page.intro}</p></div><button className="admin-primary"><Plus className="size-4" /> {page.action}</button></div><div className="admin-empty-state"><strong>{count ?? 0}</strong><span>registrerede poster</span><p>Dette område er klar til at samle data fra hjemmesidens formularer og daglige drift.</p></div></div></main>
}
