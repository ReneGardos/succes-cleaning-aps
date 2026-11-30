import type { Metadata } from "next"
import { pageMeta } from "@/lib/seo"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ProcessNext } from "@/components/process-next"

export const metadata: Metadata = pageMeta({
  title: "Opstart af rengøringsaftale | Success Cleaning",
  description: "Sådan starter vi op: adgang, nøgler, alarm og de første 30 dage med ny erhvervsrengøring. Success Cleaning i Silkeborg, Herning, Ikast og Midtjylland.",
  path: "/saadan-arbejder-vi/opstart",
})

const steps = [
  { when: "Før start", title: "Adgang og praktik", text: "Vi aftaler nøgler eller kode, alarm, parkering og hvem vi kontakter, hvis noget uventet opstår." },
  { when: "Dag 1", title: "Første rengøring", text: "Teamlederen følger med de første gange og gennemgår lokalerne sammen med jeres kontaktperson." },
  { when: "Uge 1", title: "Justering", text: "Vi samler observationer op og tilpasser rækkefølge og tidsforbrug, hvis noget skal ændres." },
  { when: "Dag 30", title: "Første evaluering", text: "Vi gennemgår resultatet sammen og låser den faste rytme, der gælder fremover." },
]

const practical = [
  { title: "Nøgler og alarm", text: "Kvitteres og registreres, så ansvaret altid er tydeligt." },
  { title: "Kontaktperson", text: "Ét navn og ét nummer hos jer og hos os." },
  { title: "Depot og udstyr", text: "Vi aftaler, hvor materialer og maskiner kan stå." },
  { title: "Forbrugsvarer", text: "Papir, sæbe og poser afstemmes efter jeres ønsker." },
]

export default function StartupPage() {
  return (
    <main>
      <section className="pw-center-hero">
        <div className="pw-wrap">
          <p className="pw-eyebrow" style={{ justifyContent: "center" }}>Sådan arbejder vi / Opstart</p>
          <h1>De første 30 dage afgør, om rengøringen sidder i skabet.</h1>
          <p className="pw-lede">Vi tager opstarten alvorligt. Derfor er teamlederen med fra dag ét, og vi følger tæt op, til alt kører, som det skal.</p>
          <div className="pw-actions">
            <Link href="/tilbud" className="pw-btn pw-btn-dark">Start med et tilbud <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="pw-wrap">
          <div className="pw-photo pw-center-photo">
            <Image src="/images/process/startup-hero.png" alt="Rengøringsteam møder ind på første opstartsdag" fill priority sizes="(min-width: 1240px) 1240px, 100vw" />
          </div>
        </div>
      </section>

      <section className="pw-section">
        <div className="pw-wrap">
          <div className="pw-rail-head">
            <p className="pw-eyebrow">Tidslinjen</p>
            <h2>Fra underskrift til fast rytme.</h2>
          </div>
          <ol className="pw-rail" style={{ listStyle: "none", padding: 0 }}>
            {steps.map((step) => (
              <li key={step.title} className="pw-rail-step">
                <span className="pw-rail-when">{step.when}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pw-section pw-practical">
        <div className="pw-wrap pw-practical-grid">
          <div className="pw-photo">
            <Image src="/images/process/detail-kitchen.png" alt="Nyrengjort personalekøkken med rene overflader" fill sizes="(min-width: 900px) 40vw, 100vw" />
          </div>
          <div className="pw-practical-copy">
            <p className="pw-eyebrow">Praktisk</p>
            <h2>Det vi aftaler, før vi går i gang.</h2>
            <div className="pw-practical-list">
              {practical.map((item) => (
                <div key={item.title} className="pw-practical-item">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProcessNext current="/saadan-arbejder-vi/opstart" />
    </main>
  )
}
