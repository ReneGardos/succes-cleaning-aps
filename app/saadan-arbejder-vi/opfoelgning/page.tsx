import type { Metadata } from "next"
import { pageMeta } from "@/lib/seo"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CalendarCheck, Check, ClipboardCheck, PhoneCall } from "lucide-react"
import { ProcessNext } from "@/components/process-next"
import { siteContact } from "@/lib/site-data"

export const metadata: Metadata = pageMeta({
  title: "Opfølgning og kvalitetskontrol | Success Cleaning Midtjylland",
  description: "Faste kvalitetstjek, en fast kontaktperson og hurtig afhjælpning. Sådan følger Success Cleaning op på erhvervsrengøring i Silkeborg, Herning, Ikast og Midtjylland.",
  path: "/saadan-arbejder-vi/opfoelgning",
})

const channels = [
  { icon: ClipboardCheck, title: "Kvalitetstjek", text: "Teamlederen gennemgår lokalerne efter en fast tjekliste og dokumenterer resultatet." },
  { icon: CalendarCheck, title: "Faste møder", text: "Kort status hvert kvartal, eller oftere hvis I ønsker det, hvor vi gennemgår observationer og behov." },
  { icon: PhoneCall, title: "Direkte kontakt", text: "Noget galt? I ringer til jeres kontaktperson og får svar samme dag." },
]

const loop = [
  { title: "I fortæller", text: "En kort besked om noget, der kan være bedre, eller noget, der fungerer godt." },
  { title: "Vi handler", text: "Vi afhjælper hurtigt og tilpasser planen, så det ikke sker igen." },
  { title: "Vi bekræfter", text: "Vi vender tilbage og sikrer, at ændringen virker i praksis." },
]

const adjustments = [
  "Flere medarbejdere eller nye lokaler",
  "Ændrede åbningstider eller sæsonudsving",
  "Ekstra dybderengøring eller gulvbehandling",
  "Nye hygiejne- eller sikkerhedskrav",
]

export default function FollowUpPage() {
  return (
    <main>
      <section className="pw-invert">
        <div className="pw-photo">
          <Image src="/images/process/followup-hero.png" alt="Kvalitetstjek og opfølgningssamtale på rengøringen" fill priority sizes="(min-width: 992px) 50vw, 100vw" />
        </div>
        <div className="pw-invert-copy">
          <p className="pw-eyebrow pw-eyebrow-light">Sådan arbejder vi / Opfølgning</p>
          <h1>Rengøring, der bliver ved med at være god.</h1>
          <p className="pw-lede">En god start er ikke nok. Vi følger løbende op, så niveauet holder, og aftalen følger med jeres hverdag.</p>
          <div className="pw-actions">
            <a href={siteContact.phoneHref} className="pw-btn pw-btn-gold">Ring {siteContact.phoneDisplay}</a>
            <Link href="/tilbud" className="pw-btn pw-btn-line">Få et tilbud</Link>
          </div>
        </div>
      </section>

      <section className="pw-section">
        <div className="pw-wrap">
          <p className="pw-eyebrow">Sådan følger vi op</p>
          <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", maxWidth: 620 }}>Tre faste måder at holde niveauet på.</h2>
          <div className="pw-channels">
            {channels.map(({ icon: Icon, title, text }) => (
              <div key={title} className="pw-channel">
                <Icon className="size-7" aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pw-section pw-loop">
        <div className="pw-wrap">
          <p className="pw-eyebrow pw-eyebrow-light">Feedback</p>
          <h2>Hvis noget kan blive bedre, skal I ikke vente.</h2>
          <div className="pw-loop-steps">
            {loop.map((item) => (
              <div key={item.title} className="pw-loop-step">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pw-section">
        <div className="pw-wrap pw-adjust">
          <div className="pw-photo">
            <Image src="/images/process/detail-floor.png" alt="Blankt gulv efter professionel gulvbehandling" fill sizes="(min-width: 900px) 45vw, 100vw" />
          </div>
          <div>
            <p className="pw-eyebrow">Fleksibilitet</p>
            <h2>Aftalen følger med, når jeres behov ændrer sig.</h2>
            <ul>
              {adjustments.map((item) => (
                <li key={item}>
                  <Check className="size-4" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pw-actions">
              <Link href="/kontakt" className="pw-btn pw-btn-dark">Kontakt os <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      <ProcessNext current="/saadan-arbejder-vi/opfoelgning" />
    </main>
  )
}
