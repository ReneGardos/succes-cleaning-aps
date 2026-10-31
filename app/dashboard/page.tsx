import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data: profile } = await supabase.from('profiles').select('full_name, role').eq('id', user.id).maybeSingle()
  const isAdmin = profile?.role?.toLowerCase() === 'admin' || user.user_metadata?.role?.toLowerCase() === 'admin' || user.app_metadata?.role?.toLowerCase() === 'admin' || user.user_metadata?.is_admin === true

  return <main className="min-h-screen bg-secondary/30 px-4 pb-16 pt-28"><div className="mx-auto flex max-w-6xl flex-col gap-8"><div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-sm font-medium text-primary">Succes Cleaning portal</p><h1 className="font-serif text-4xl font-semibold tracking-tight">Velkommen, {profile?.full_name || user.email}</h1><p className="mt-2 text-muted-foreground">Her får du overblik over dine aftaler, tilbud og service.</p></div><form action="/auth/sign-out" method="post"><Button variant="outline" type="submit">Log ud</Button></form></div><div className="grid gap-5 md:grid-cols-3"><Card><CardHeader><CardTitle className="text-base">Kommende aftaler</CardTitle></CardHeader><CardContent><p className="text-3xl font-semibold">0</p><p className="text-sm text-muted-foreground">Ingen aftaler endnu</p></CardContent></Card><Card><CardHeader><CardTitle className="text-base">Åbne tilbud</CardTitle></CardHeader><CardContent><p className="text-3xl font-semibold">0</p><p className="text-sm text-muted-foreground">Vi kontakter dig snart</p></CardContent></Card><Card><CardHeader><CardTitle className="text-base">Din rolle</CardTitle></CardHeader><CardContent><p className="text-3xl font-semibold capitalize">{profile?.role || 'kunde'}</p><p className="text-sm text-muted-foreground">Adgang styres sikkert</p></CardContent></Card></div>{isAdmin && <Card><CardHeader><CardTitle>Administration</CardTitle></CardHeader><CardContent><p className="text-muted-foreground">CRM, tilbud, services og planlægning samles her.</p><Button asChild className="mt-4"><Link href="/dashboard/admin">Åbn admin workspace</Link></Button></CardContent></Card>}</div></main>
}
