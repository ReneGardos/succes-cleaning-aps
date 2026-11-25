import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { privateMeta } from "@/lib/seo"
export const metadata = privateMeta

export default async function CustomerPage() {
  const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser(); if (!user) redirect('/auth/login')
  const { data: customer } = await supabase.from('customers').select('id, address').eq('profile_id', user.id).maybeSingle()
  const { data: quotes } = customer ? await supabase.from('quotes').select('id, status, total').eq('customer_id', customer.id).order('created_at', { ascending: false }).limit(5) : { data: [] }
  return <main className="min-h-screen bg-secondary/30 px-4 pb-16 pt-28"><div className="mx-auto flex max-w-5xl flex-col gap-8"><div><p className="text-sm font-medium text-primary">Kundeportal</p><h1 className="font-serif text-4xl font-semibold tracking-tight">Dine aftaler og tilbud</h1><p className="mt-2 text-muted-foreground">Hold overblikket samlet ét sted.</p></div><div className="grid gap-5 md:grid-cols-2"><Card><CardHeader><CardTitle className="text-base">Adresse</CardTitle></CardHeader><CardContent><p className="text-muted-foreground">{customer?.address || 'Din adresse bliver tilføjet af teamet.'}</p></CardContent></Card><Card><CardHeader><CardTitle className="text-base">Tilbud</CardTitle></CardHeader><CardContent className="flex flex-col gap-3">{quotes?.length ? quotes.map((quote) => <div className="flex items-center justify-between rounded-lg border p-3 text-sm" key={quote.id}><span>Tilbud</span><span className="text-muted-foreground">{quote.status}{quote.total ? ` · ${quote.total} kr.` : ''}</span></div>) : <p className="text-muted-foreground">Ingen tilbud endnu.</p>}</CardContent></Card></div></div></main>
}
