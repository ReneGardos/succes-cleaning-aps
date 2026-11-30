import type { Metadata } from "next"
import { pageMeta } from "@/lib/seo"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { siteContact } from "@/lib/site-data"

export const metadata: Metadata = pageMeta({
  title: "Sådan arbejder vi med erhvervsrengøring | Success Cleaning",
  description: "Fra første samtale til fast rengøring: Se hvordan Success Cleaning planlægger, aftaler, starter op og følger op på erhvervsrengøring i Silkeborg, Herning, Ikast og Midtjylland.",
  path: "/saadan-arbejder-vi",
})

const chapters = [
  {
    href: "/saadan-arbejder-vi/planlaegning",
    image: "/images/process/planning-hero.png",
    alt: "Rengøringsleder gennemgår lokaler og rengøringsplan med en kunde",
    title: "Planlægning",
    text: "Vi besigtiger lokalerne, kortlægger overflader og zoner og bygger en rengøringsplan, der passer til jeres åbningstider og medarbejdere.",
  },
  {
    href: "/saadan-arbejder-vi/rengoeringsaftaler",
    image: "/images/process/agreements-hero.png",
    alt: "Rengøringsaftale og tjekliste på et skrivebord",
    title: "Rengøringsaftaler",
    text: "Omfang, frekvens, pris og opsigelse står sort på hvidt. Ingen overraskelser, og ingen binding ud over det, vi aftaler sammen.",
  },
  {
    href: "/saadan-arbejder-vi/opstart",
    image: "/images/process/startup-hero.png",
    alt: "Rengøringsteam møder ind på første opstartsdag",
    title: "Opstart",
    text: "Nøgler, alarm, kontaktpersoner og første rengøring afstemmes, så de første 30 dage kører roligt og trygt.",
  },
  {
    href: "/saadan-arbejder-vi/opfoelgning",
    image: "/images/process/followup-hero.png",
    alt: "Kvalitetstjek og opfølgningssamtale på rengøringen",
    title: "Opfølgning",
    text: "Faste kvalitetstjek og en fast kontaktperson sikrer, at rengøringen holder niveauet, og at aftalen kan justeres, når behovet ændrer sig.",
  },
]

const promises = [
  { title: "Én kontaktperson", text: "I har ét direkte nummer til den, der kender jeres lokaler." },
  { title: "Fast team", text: "Samme medarbejdere kommer hver gang, så de kender jeres rutiner." },
  { title: "Tydelig pris", text: "Et konkret tilbud uden skjulte tillæg for ekstra kvadratmeter eller timer." },
]

export default function HowWeWorkPage() {
  return (
    <main>
      <section className="pw-split-hero">
        <div className="pw-wrap">
          <div>
            <p className="pw-eyebrow pw-eyebrow-light">Sådan arbejder vi</p>
            <h1>Fra første samtale til faste, rene rammer.</h1>
            <p className="pw-lede">
              Fire trin, der gør det enkelt at skifte til Success Cleaning. Vi lytter først, planlægger grundigt og følger op, til I er helt trygge.
            </p>
            <div className="pw-actions">
              <Link href="/tilbud" className="pw-btn pw-btn-gold">
                Få et uforpligtende tilbud <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a href={siteContact.phoneHref} className="pw-btn pw-btn-line">Ring {siteContact.phoneDisplay}</a>
            </div>
          </div>
          <div className="pw-split-frame">
            <div className="pw-photo">
              <Image src="/images/process/overview-hero.png" alt="Success Cleaning-medarbejder i gang med at rengøre et moderne kontor" fill priority sizes="(min-width: 992px) 45vw, 100vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="pw-section">
        <div className="pw-wrap">
          <p className="pw-eyebrow">Forløbet</p>
          <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", maxWidth: 640 }}>Fire trin, I kan regne med.</h2>
          <div className="pw-chapters">
            {chapters.map((chapter, index) => (
              <article key={chapter.href} className="pw-chapter">
                <div className="pw-photo">
                  <Image src={chapter.image} alt={chapter.alt} fill sizes="(min-width: 900px) 45vw, 100vw" />
                </div>
                <div>
                  <span className="pw-chapter-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.text}</p>
                  <Link href={chapter.href} className="pw-more">
                    Læs mere om {chapter.title.toLowerCase()} <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pw-section pw-promise">
        <div className="pw-wrap">
          <p className="pw-eyebrow">Vores løfte</p>
          <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", maxWidth: 620 }}>Det kan I forvente, uanset om vi rengør 200 eller 5.000 m².</h2>
          <div className="pw-promise-grid">
            {promises.map((promise) => (
              <div key={promise.title} className="pw-promise-item">
                <h3>{promise.title}</h3>
                <p>{promise.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
