import Link from "next/link"
import { notFound, redirect } from "next/navigation"
import { ArrowLeft, Plus } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import AdminRecordTable from "@/components/admin-record-table"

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
  const { data: records, count } = await supabase.from(page.table).select("*", { count: "exact" }).order("created_at", { ascending: false }).limit(30)
  const rows = (records ?? []) as Record<string, unknown>[]
  return <main className="admin-shell"><div className="admin-workspace"><Link href="/dashboard/admin" className="admin-back"><ArrowLeft className="size-4" /> Tilbage til overblik</Link><p className="admin-eyebrow">Administration / {page.title}</p><div className="admin-workspace-heading"><div><h1>{page.title}</h1><p>{page.intro}</p></div><Link href="/kontakt" className="admin-primary"><Plus className="size-4" /> Opret via kontakt</Link></div><div className="admin-record-summary"><strong>{count ?? rows.length}</strong><span>registrerede poster</span></div>{rows.length ? <AdminRecordTable records={rows} /> : <div className="admin-empty-state"><strong>0</strong><span>registrerede poster</span><p>Der er endnu ingen poster i denne del af administrationen.</p></div>}</div></main>
}
