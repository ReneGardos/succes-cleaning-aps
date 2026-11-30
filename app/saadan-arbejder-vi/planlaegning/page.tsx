import type { Metadata } from "next"
import { pageMeta } from "@/lib/seo"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Building2, DoorOpen, Droplets, Layers, ShieldCheck, Sparkles } from "lucide-react"
import { ProcessNext } from "@/components/process-next"

export const metadata: Metadata = pageMeta({
  title: "Planlægning af erhvervsrengøring | Success Cleaning",
  description: "Sådan planlægger vi erhvervsrengøring: besigtigelse, zoneopdeling og en rengøringsplan skræddersyet til jeres lokaler i Silkeborg, Herning, Ikast og Midtjylland.",
  path: "/saadan-arbejder-vi/planlaegning",
})

const areas = [
  { icon: DoorOpen, title: "Adgang og åbningstider", text: "Vi kortlægger, hvornår lokalerne er tomme, og hvordan vi kommer ind." },
  { icon: Layers, title: "Gulve og overflader", text: "Vi identificerer gulvtyper og materialer, så vi bruger de rigtige metoder." },
  { icon: Droplets, title: "Toiletter og køkkener", text: "Hygiejnezoner får højere frekvens og særskilt udstyr." },
  { icon: Building2, title: "Fællesarealer", text: "Reception, gange og mødelokaler prioriteres efter, hvor mange der bruger dem." },
  { icon: ShieldCheck, title: "Særlige krav", text: "Allergier, fødevarekrav, alarm og interne regler dokumenteres fra start." },
  { icon: Sparkles, title: "Periodiske opgaver", text: "Vinduer, dybderengøring og gulvbehandling lægges ind i årsplanen." },
]

const matrix = [
  { zone: "Kontorer og arbejdspladser", daily: true, weekly: false, monthly: false },
  { zone: "Toiletter og baderum", daily: true, weekly: false, monthly: false },
  { zone: "Køkken og kantine", daily: true, weekly: false, monthly: false },
  { zone: "Gulve i fællesarealer", daily: false, weekly: true, monthly: false },
  { zone: "Mødelokaler", daily: false, weekly: true, monthly: false },
  { zone: "Vinduer og glaspartier", daily: false, weekly: false, monthly: true },
]

export default function PlanningPage() {
  return (
    <main>
      <section className="pw-bleed">
        <div className="pw-photo">
          <Image src="/images/process/planning-hero.png" alt="Rengøringsleder gennemgår lokaler og plan med en kunde" fill priority sizes="100vw" />
        </div>
        <div className="pw-wrap">
          <p className="pw-eyebrow pw-eyebrow-light">Sådan arbejder vi / Planlægning</p>
          <h1>En rengøringsplan bygget på jeres lokaler, ikke på en skabelon.</h1>
          <p className="pw-lede">Vi kommer ud og ser tingene med egne øjne, før vi giver et tilbud. Det er sådan, rengøringen bliver rigtig fra første dag.</p>
        </div>
      </section>

      <section className="pw-section">
        <div className="pw-wrap pw-sticky-grid">
          <div className="pw-sticky-copy">
            <p className="pw-eyebrow">Besigtigelsen</p>
            <h2>Seks ting vi kortlægger, før vi planlægger.</h2>
            <p>Besigtigelsen er uforpligtende og tager typisk 30 til 60 minutter. Bagefter har vi alt, hvad vi skal bruge til et præcist tilbud.</p>
            <div className="pw-actions">
              <Link href="/tilbud" className="pw-btn pw-btn-dark">Book en besigtigelse <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="pw-areas">
            {areas.map(({ icon: Icon, title, text }) => (
              <div key={title} className="pw-area">
                <Icon className="size-5" aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pw-section pw-matrix-band">
        <div className="pw-wrap">
          <p className="pw-eyebrow pw-eyebrow-light">Eksempel på frekvens</p>
          <h2>Rigtig rengøring til rigtig tid.</h2>
          <p className="pw-lede">Ikke alle zoner skal rengøres lige ofte. Vi fordeler tiden, så jeres budget går til det, der gør størst forskel.</p>
          <div className="pw-matrix-scroll">
            <table className="pw-matrix">
              <thead>
                <tr>
                  <th scope="col">Zone</th>
                  <th scope="col">Dagligt</th>
                  <th scope="col">Ugentligt</th>
                  <th scope="col">Månedligt</th>
                </tr>
              </thead>
              <tbody>
                {matrix.map((row) => (
                  <tr key={row.zone}>
                    <th scope="row">{row.zone}</th>
                    {[row.daily, row.weekly, row.monthly].map((on, i) => (
                      <td key={i}>
                        <span className={on ? "pw-dot" : "pw-dot pw-dot-off"} />
                        <span className="sr-only">{on ? "Ja" : "Nej"}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="pw-trio">
        <div className="pw-photo">
          <Image src="/images/process/detail-surfaces.png" alt="Rengøring af skrivebord og glasoverflader i et kontor" fill sizes="(min-width: 900px) 50vw, 100vw" />
        </div>
        <div className="pw-trio-copy">
          <p className="pw-eyebrow">Resultatet</p>
          <h2>En plan, I kan læse og forstå.</h2>
          <p>Du får en overskuelig opgavebeskrivelse pr. zone og en tydelig tidsplan. Den bliver grundlaget for jeres rengøringsaftale.</p>
          <div className="pw-actions">
            <Link href="/saadan-arbejder-vi/rengoeringsaftaler" className="pw-btn pw-btn-dark">Se, hvordan aftalen ser ud</Link>
          </div>
        </div>
      </section>

      <ProcessNext current="/saadan-arbejder-vi/planlaegning" />
    </main>
  )
}
