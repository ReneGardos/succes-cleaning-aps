import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function SignUpSuccessPage() {
  return <main className="flex min-h-screen items-center justify-center bg-secondary/30 px-4 py-24"><Card className="w-full max-w-md"><CardHeader><CardTitle>Bekræft din email</CardTitle></CardHeader><CardContent className="flex flex-col gap-5"><p className="text-muted-foreground">Vi har sendt et bekræftelseslink til din emailadresse. Når den er bekræftet, kan du logge ind.</p><Button asChild><Link href="/auth/login">Til login</Link></Button></CardContent></Card></main>
}
