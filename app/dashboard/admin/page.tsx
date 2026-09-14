import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default async function AdminPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')
  const { data: profile } = await supabase.from('profiles').select('role, full_name').eq('id', user.id).maybeSingle()
  if (profile?.role !== 'admin') redirect('/dashboard')
  const [{ count: leads }, { count: jobs }, { count: customers }] = await Promise.all([
    supabase.from('leads').select('id', { count: 'exact', head: true }),
    supabase.from('jobs').select('id', { count: 'exact', head: true }),
    supabase.from('customers').select('id', { count: 'exact', head: true }),
  ])
  return <main className="min-h-screen bg-secondary/30 px-4 pb-16 pt-28"><div className="mx-auto flex max-w-6xl flex-col gap-8"><div><p className="text-sm font-medium text-primary">Admin workspace</p><h1 className="font-serif text-4xl font-semibold tracking-tight">Driftsoverblik</h1><p className="mt-2 text-muted-foreground">Hej {profile?.full_name || user.email}. Her samler du leads, kunder og dagens opgaver.</p></div><div className="grid gap-5 md:grid-cols-3"><Metric title="Nye leads" value={leads ?? 0} label="Klar til opfølgning" /><Metric title="Planlagte jobs" value={jobs ?? 0} label="I kalenderen" /><Metric title="Kunder" value={customers ?? 0} label="Aktive relationer" /></div><Card><CardHeader className="flex flex-row items-center justify-between"><CardTitle>CRM-moduler</CardTitle><Badge variant="secondary">Foundation</Badge></CardHeader><CardContent className="grid gap-3 text-sm text-muted-foreground sm:grid-cols-3"><div className="rounded-lg border bg-background p-4"><p className="font-medium text-foreground">Leads</p><p className="mt-1">Kontaktforespørgsler og pipeline.</p></div><div className="rounded-lg border bg-background p-4"><p className="font-medium text-foreground">Tilbud</p><p className="mt-1">Opret, send og følg op på tilbud.</p></div><div className="rounded-lg border bg-background p-4"><p className="font-medium text-foreground">Planlægning</p><p className="mt-1">Fordel jobs til medarbejdere.</p></div></CardContent></Card></div></main>
}
function Metric({ title, value, label }: { title: string; value: number; label: string }) { return <Card><CardHeader><CardTitle className="text-base">{title}</CardTitle></CardHeader><CardContent><p className="text-3xl font-semibold">{value}</p><p className="text-sm text-muted-foreground">{label}</p></CardContent></Card> }
