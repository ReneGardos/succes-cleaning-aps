import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { privateMeta } from "@/lib/seo"
export const metadata = privateMeta

export default async function EmployeePage() {
  const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser(); if (!user) redirect('/auth/login')
  const { data: profile } = await supabase.from('profiles').select('role, full_name').eq('id', user.id).maybeSingle(); if (profile?.role !== 'employee' && profile?.role !== 'admin') redirect('/dashboard')
  const { data: assignments } = await supabase.from('job_assignments').select('job_id, jobs(status, address, scheduled_start)').eq('employee_id', user.id)
  return <main className="min-h-screen bg-secondary/30 px-4 pb-16 pt-28"><div className="mx-auto flex max-w-5xl flex-col gap-8"><div><p className="text-sm font-medium text-primary">Medarbejderportal</p><h1 className="font-serif text-4xl font-semibold tracking-tight">Dagens opgaver</h1><p className="mt-2 text-muted-foreground">Hej {profile?.full_name || user.email}. Her er dine tildelte jobs.</p></div><Card><CardHeader className="flex flex-row items-center justify-between"><CardTitle>Mine jobs</CardTitle><Badge variant="secondary">{assignments?.length ?? 0}</Badge></CardHeader><CardContent className="flex flex-col gap-3">{assignments?.length ? assignments.map((assignment) => <div className="flex flex-col gap-1 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between" key={assignment.job_id}><span className="font-medium">{assignment.jobs?.[0]?.address || 'Adresse ikke angivet'}</span><span className="text-sm text-muted-foreground">{assignment.jobs?.[0]?.status || 'scheduled'}</span></div>) : <p className="text-muted-foreground">Du har ingen tildelte jobs endnu.</p>}</CardContent></Card></div></main>
}
