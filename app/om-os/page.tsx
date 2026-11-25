import Link from "next/link"
import { pageMeta } from "@/lib/seo"
export const metadata = pageMeta({ title: "Om os – rengøringsfirma i Silkeborg", description: "Success Cleaning er et rengøringsfirma fra Silkeborg, der leverer erhvervsrengøring i hele Midtjylland. Mød virksomheden bag.", path: "/om-os" })

const values = [
  ["Kvalitet først", "Vi arbejder efter tydelige standarder og følger op, så kvaliteten er stabil fra første besøg."],
  ["Faste mennesker", "I møder et engageret team, der kender jeres lokaler, rutiner og forventninger."],
  ["Ansvarlig drift", "Vi vælger skånsomme løsninger og planlægger arbejdet med omtanke for mennesker og miljø."],
]

export default function AboutPage() {
  return <main className="bootstrap-page"><section className="bootstrap-hero"><div className="bootstrap-container"><span className="bootstrap-eyebrow">Om Success Cleaning</span><h1>Vi skaber rene rammer for mennesker og forretning.</h1><p>Success Cleaning er en professionel rengørings- og facilitypartner for virksomheder i hele Midtjylland. Vi kombinerer nærvær, systematik og fleksible løsninger.</p><div className="bootstrap-actions"><Link className="bootstrap-btn bootstrap-btn-primary" href="/kontakt">Mød os til en gennemgang</Link><Link className="bootstrap-btn bootstrap-btn-outline" href="/om-os/vores-vaerdier">Vores værdier</Link></div></div></section><section className="bootstrap-container bootstrap-section"><div className="bootstrap-section-heading"><span className="bootstrap-eyebrow">En fast partner</span><h2>Rengøring skal bare fungere.</h2><p>Vi tager ansvar for den daglige drift, så I kan koncentrere jer om jeres kunder, medarbejdere og kerneforretning. Fra den første gennemgang til den løbende opfølgning er kommunikationen enkel og tilgængelig.</p></div><div className="bootstrap-stat-grid"><div><strong>20+</strong><span>års erfaring</span></div><div><strong>600+</strong><span>opgaver årligt</span></div><div><strong>100%</strong><span>tilfredshedsfokus</span></div></div></section><section className="bootstrap-section bootstrap-section-muted"><div className="bootstrap-container"><div className="bootstrap-section-heading"><span className="bootstrap-eyebrow">Det kan I forvente</span><h2>Ordentlighed i alle led.</h2></div><div className="bootstrap-card-grid">{values.map(([title, text], index) => <article className="bootstrap-card" key={title}><span className="bootstrap-card-number">0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section></main>
}
