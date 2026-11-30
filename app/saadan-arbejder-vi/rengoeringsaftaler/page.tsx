import type { Metadata } from "next"
import { pageMeta } from "@/lib/seo"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ProcessNext } from "@/components/process-next"

export const metadata: Metadata = pageMeta({
  title: "Rengøringsaftaler til erhverv | Success Cleaning Midtjylland",
  description: "Tydelige rengøringsaftaler uden skjulte priser: omfang, frekvens, pris, opsigelse og kvalitetskrav. Erhvervsrengøring i Silkeborg, Herning, Ikast og Midtjylland.",
  path: "/saadan-arbejder-vi/rengoeringsaftaler",
})

const clauses = [
  { title: "Omfang", text: "Præcis hvilke opgaver der udføres i hvilke zoner, så der aldrig er tvivl om, hvad der er inkluderet." },
  { title: "Frekvens og tidspunkt", text: "Hvilke dage og tidspunkter vi kommer, og hvordan vi håndterer helligdage og lukkedage." },
  { title: "Pris", text: "Fast månedspris baseret på besigtigelsen. Ekstra opgaver aftales og prissættes på forhånd." },
  { title: "Materialer og udstyr", text: "Vi leverer maskiner og rengøringsmidler. Forbrugsvarer som papir og sæbe kan indgå efter ønske." },
  { title: "Kvalitet og reklamation", text: "Fastlagte kvalitetskrav og en kort vej til afhjælpning, hvis noget ikke lever op til aftalen." },
  { title: "Opsigelse", text: "Rimelige, klare vilkår, så I altid kender jeres muligheder. Ingen skjult binding." },
]

const questions = [
  { q: "Er der en bindingsperiode?", a: "Vi aftaler en rimelig opsigelsesperiode, som står tydeligt i aftalen. Vi vil hellere beholde jer på resultatet end på kontrakten." },
  { q: "Kan aftalen justeres undervejs?", a: "Ja. Hvis I får flere medarbejdere, nye lokaler eller andre åbningstider, tilpasser vi omfang og frekvens." },
  { q: "Hvad sker der ved sygdom hos jeres faste team?", a: "Vi har afløsere, der kender jeres lokaler, så rengøringen ikke udebliver." },
  { q: "Er I forsikret?", a: "Ja. Vi har ansvars- og erhvervsforsikring, og dokumentation udleveres på forespørgsel." },
  { q: "Hvornår får vi et konkret tilbud?", a: "Typisk inden for to hverdage efter besigtigelsen." },
]

export default function AgreementsPage() {
  return (
    <main>
      <section className="pw-doc-hero">
        <div className="pw-wrap">
          <div className="pw-doc-hero-copy">
            <p className="pw-eyebrow">Sådan arbejder vi / Rengøringsaftaler</p>
            <h1>En aftale, der er til at forstå, og til at holde.</h1>
            <p className="pw-lede">Vi skriver aftalen på almindeligt dansk. Den beskriver, hvad vi gør, hvornår vi gør det, og hvad det koster.</p>
            <div className="pw-actions">
              <Link href="/tilbud" className="pw-btn pw-btn-dark">Få et tilbud <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="pw-photo">
            <Image src="/images/process/agreements-hero.png" alt="Rengøringsaftale og tjekliste på et skrivebord" fill priority sizes="(min-width: 992px) 40vw, 100vw" />
          </div>
        </div>
      </section>

      <section className="pw-section">
        <div className="pw-wrap pw-sheet-wrap">
          <div className="pw-sheet-intro">
            <p className="pw-eyebrow">Indholdet</p>
            <h2>Seks punkter, der står i enhver aftale.</h2>
            <p>Uanset om I er et kontor på 200 m² eller et lager på 5.000 m², følger aftalen samme struktur.</p>
          </div>
          <div className="pw-sheet">
            <div className="pw-sheet-head">
              <span>Rengøringsaftale</span>
              <span>Success Cleaning ApS</span>
            </div>
            {clauses.map((clause) => (
              <div key={clause.title} className="pw-clause">
                <h3>{clause.title}</h3>
                <p>{clause.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pw-section pw-faq">
        <div className="pw-wrap pw-faq-grid">
          <div>
            <p className="pw-eyebrow">Spørgsmål om aftalen</p>
            <h2>Det spørger kunderne oftest om.</h2>
          </div>
          <div>
            {questions.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ProcessNext current="/saadan-arbejder-vi/rengoeringsaftaler" />
    </main>
  )
}
