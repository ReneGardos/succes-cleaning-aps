import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta({
  title: "Kontakt os – erhvervsrengøring i Midtjylland",
  description: "Kontakt Success Cleaning på +45 50 90 79 07 eller info@successcleaningaps.dk. Tingvejen 14N, 8600 Silkeborg. Vi svarer hurtigt på din henvendelse.",
  path: "/kontakt",
})

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
