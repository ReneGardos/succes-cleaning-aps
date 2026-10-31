import Link from "next/link"
import { redirect } from "next/navigation"
import { ArrowUpRight, BriefcaseBusiness, FileText, LayoutDashboard, MessageSquare, Users, Wrench } from "lucide-react"
import { createClient } from "@/lib/supabase/server"

const sections = [
  { label: "Kunder", description: "Se og håndter kundeprofiler", href: "/dashboard/admin/kunder", icon: Users },
  { label: "Forespørgsler", description: "Nye tilbud og kontaktformularer", href: "/dashboard/admin/foresporgsler", icon: MessageSquare },
  { label: "Opgaver", description: "Planlæg og følg rengøringsopgaver", href: "/dashboard/admin/opgaver", icon: BriefcaseBusiness },
  { label: "Services", description: "Administrér virksomhedens ydelser", href: "/services", icon: Wrench },
]

async function countRows(supabase: Awaited<ReturnType<typeof createClient>>, table: string) {
  const result = await supabase.from(table).select("id", { count: "exact", head: true })
  return result.error ? 0 : result.count ?? 0
}

export default async function AdminDashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/auth/login?next=/dashboard/admin")

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle()
  const isAdmin = profile?.role?.toLowerCase() === "admin" || user.user_metadata?.role?.toLowerCase() === "admin" || user.app_metadata?.role?.toLowerCase() === "admin" || user.user_metadata?.is_admin === true
  if (!isAdmin) redirect("/dashboard")

  const [customers, requests, jobs, quotes] = await Promise.all([
    countRows(supabase, "profiles"),
    countRows(supabase, "contact_submissions"),
    countRows(supabase, "jobs"),
    countRows(supabase, "quotes"),
  ])

  const metrics = [
    { label: "Brugere og kunder", value: customers, icon: Users },
    { label: "Kontaktforespørgsler", value: requests, icon: MessageSquare },
    { label: "Planlagte opgaver", value: jobs, icon: BriefcaseBusiness },
    { label: "Tilbud", value: quotes, icon: FileText },
  ]

  return <main className="admin-shell"><header className="admin-topbar"><div><p className="admin-eyebrow">Succes Cleaning / Administration</p><h1>Godmorgen, administrator</h1><p>Her får du et samlet overblik over virksomheden og de næste handlinger.</p></div><Link href="/" className="admin-view-site">Se hjemmeside <ArrowUpRight className="size-4" /></Link></header><section className="admin-metrics" aria-label="Nøgletal">{metrics.map(({ label, value, icon: Icon }) => <article className="admin-metric" key={label}><Icon className="size-5" /><strong>{value}</strong><span>{label}</span></article>)}</section><section className="admin-section"><div className="admin-section-heading"><div><p className="admin-eyebrow">Arbejdsoverblik</p><h2>Hvad vil du arbejde med?</h2></div><LayoutDashboard className="admin-heading-icon" /></div><div className="admin-actions">{sections.map(({ label, description, href, icon: Icon }) => <Link href={href} className="admin-action" key={label}><span className="admin-action-icon"><Icon className="size-5" /></span><span><strong>{label}</strong><small>{description}</small></span><ArrowUpRight className="admin-action-arrow size-4" /></Link>)}</div></section><section className="admin-note"><div><p className="admin-eyebrow">Næste skridt</p><h2>Hold alle henvendelser samlet ét sted.</h2><p>Når en kunde bruger kontaktformularen, kan forespørgslen samles i adminområdet og følges fra første kontakt til afsluttet opgave.</p></div><Link href="/kontakt" className="admin-primary">Åbn kontaktformular</Link></section></main>
}
