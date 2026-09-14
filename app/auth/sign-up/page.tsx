'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function SignUpPage() {
  const router = useRouter()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setPending(true); setError(''); setMessage('')
    const supabase = createClient()
    const { error: authError } = await supabase.auth.signUp({ email: form.email, password: form.password, options: { emailRedirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL || `${window.location.origin}/auth/callback`, data: { full_name: form.name } } })
    setPending(false)
    if (authError) { setError(authError.message.toLowerCase().includes('already') ? 'Der findes allerede en konto med denne email.' : 'Kunne ikke oprette kontoen. Kontroller dine oplysninger.'); return }
    setMessage('Tjek din email for at bekræfte kontoen.')
    router.push('/auth/sign-up-success')
  }

  return <main className="flex min-h-screen items-center justify-center bg-secondary/30 px-4 py-24"><Card className="w-full max-w-md"><CardHeader><CardTitle>Opret konto</CardTitle><CardDescription>Opret en portal til tilbud, aftaler og service.</CardDescription></CardHeader><CardContent><form onSubmit={submit} className="flex flex-col gap-5"><div className="flex flex-col gap-2"><Label htmlFor="name">Fulde navn</Label><Input id="name" required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></div><div className="flex flex-col gap-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></div><div className="flex flex-col gap-2"><Label htmlFor="password">Adgangskode</Label><Input id="password" type="password" minLength={8} required value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} /></div>{error && <p role="alert" className="text-sm text-destructive">{error}</p>}{message && <p className="text-sm text-primary">{message}</p>}<Button type="submit" disabled={pending}>{pending ? 'Opretter…' : 'Opret konto'}</Button><p className="text-center text-sm text-muted-foreground">Har du allerede en konto? <Link className="font-medium text-primary hover:underline" href="/auth/login">Log ind</Link></p></form></CardContent></Card></main>
}
