import Link from "next/link"
import { redirect } from "next/navigation"
import { ArrowUpRight, BriefcaseBusiness, FileText, LayoutDashboard, MessageSquare, Users, Wrench } from "lucide-react"
import { createClient } from "@/lib/supabase/server"

const sections = [
  { label: "Kunder", description: "Se og håndter aktive kunder", href: "/dashboard/admin/kunder", icon: Users },
  { label: "Forespørgsler", description: "Nye tilbud og kontaktformularer", href: "/dashboard/admin/foresporgsler", icon: MessageSquare },
  { label: "Leads", description: "Følg potentielle kunder", href: "/dashboard/admin/leads", icon: FileText },
  { label: "Opgaver", description: "Planlæg og følg rengøringsopgaver", href: "/dashboard/admin/opgaver", icon: BriefcaseBusiness },
  { label: "Tilbud", description: "Følg op på priser og aftaler", href: "/dashboard/admin/tilbud", icon: FileText },
  { label: "Services", description: "Administrér virksomhedens ydelser", href: "/services", icon: Wrench },
  { label: "Indhold", description: "Åbn den offentlige serviceoversigt", href: "/services", icon: LayoutDashboard },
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
  const isAdmin = profile?.role?.toLowerCase() === "admin"
  if (!isAdmin) redirect("/dashboard")

  const [customers, requests, leads, jobs, quotes] = await Promise.all([
    countRows(supabase, "customers"),
    countRows(supabase, "contact_requests"),
    countRows(supabase, "leads"),
    countRows(supabase, "jobs"),
    countRows(supabase, "quotes"),
  ])
  const { data: recentRequests } = await supabase.from("contact_requests").select("id, name, email, message, created_at").order("created_at", { ascending: false }).limit(5)

  const metrics = [
    { label: "Aktive kunder", value: customers, icon: Users },
    { label: "Kontaktforespørgsler", value: requests, icon: MessageSquare },
    { label: "Nye leads", value: leads, icon: FileText },
    { label: "Planlagte opgaver", value: jobs, icon: BriefcaseBusiness },
    { label: "Tilbud", value: quotes, icon: FileText },
  ]

  return <main className="admin-shell"><header className="admin-topbar"><div><p className="admin-eyebrow">Success Cleaning / Administration</p><h1>Godmorgen, administrator</h1><p>Her får du et samlet overblik over virksomheden og de næste handlinger.</p></div><Link href="/" className="admin-view-site">Se hjemmeside <ArrowUpRight className="size-4" /></Link></header><section className="admin-metrics" aria-label="Nøgletal">{metrics.map(({ label, value, icon: Icon }) => <article className="admin-metric" key={label}><Icon className="size-5" /><strong>{value}</strong><span>{label}</span></article>)}</section><section className="admin-section"><div className="admin-section-heading"><div><p className="admin-eyebrow">Arbejdsoverblik</p><h2>Hvad vil du arbejde med?</h2></div><LayoutDashboard className="admin-heading-icon" /></div><div className="admin-actions">{sections.map(({ label, description, href, icon: Icon }) => <Link href={href} className="admin-action" key={label}><span className="admin-action-icon"><Icon className="size-5" /></span><span><strong>{label}</strong><small>{description}</small></span><ArrowUpRight className="admin-action-arrow size-4" /></Link>)}</div></section><section className="admin-inbox"><div className="admin-section-heading"><div><p className="admin-eyebrow">Seneste henvendelser</p><h2>Kontaktindbakke</h2></div><Link href="/dashboard/admin/foresporgsler" className="admin-view-site">Se alle</Link></div>{recentRequests?.length ? <div className="admin-request-list">{recentRequests.map((request) => <article className="admin-request" key={request.id}><div><strong>{request.name}</strong><small>{request.email}</small></div><p>{request.message || "Ingen besked"}</p><time dateTime={request.created_at}>{new Date(request.created_at).toLocaleDateString("da-DK")}</time></article>)}</div> : <div className="admin-empty-state admin-empty-state-compact"><strong>0</strong><span>nye henvendelser</span><p>Nye kontaktformularer og tilbudsforespørgsler vises her.</p></div>}</section><section className="admin-note"><div><p className="admin-eyebrow">Næste skridt</p><h2>Hold alle henvendelser samlet ét sted.</h2><p>Når en kunde bruger kontaktformularen, kan forespørgslen samles i adminområdet og følges fra første kontakt til afsluttet opgave.</p></div><Link href="/kontakt" className="admin-primary">Åbn kontaktformular</Link></section></main>
}
