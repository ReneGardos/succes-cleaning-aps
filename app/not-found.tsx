import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = { title: { absolute: "Siden findes ikke | Success Cleaning" }, robots: { index: false, follow: true } }

export default function NotFound() {
  return (
    <main className="bootstrap-page">
      <section className="bootstrap-hero">
        <div className="bootstrap-container">
          <span className="bootstrap-eyebrow">Fejl 404</span>
          <h1>Siden findes ikke</h1>
          <p>Siden kan være flyttet eller slettet. Find det, du leder efter, herunder.</p>
          <div className="bootstrap-actions">
            <Link className="bootstrap-btn bootstrap-btn-primary" href="/">Til forsiden</Link>
            <Link className="bootstrap-btn bootstrap-btn-outline" href="/services">Se services</Link>
          </div>
        </div>
      </section>
      <section className="bootstrap-container bootstrap-section">
        <ul className="flex flex-col gap-2">
          <li><Link href="/rengoering-midtjylland" className="font-medium text-[#927039] underline">Erhvervsrengøring i Midtjylland</Link></li>
          <li><Link href="/erhvervsrengoering/silkeborg" className="font-medium text-[#927039] underline">Erhvervsrengøring i Silkeborg</Link></li>
          <li><Link href="/priser" className="font-medium text-[#927039] underline">Priser</Link></li>
          <li><Link href="/kontakt" className="font-medium text-[#927039] underline">Kontakt</Link></li>
        </ul>
      </section>
    </main>
  )
}
