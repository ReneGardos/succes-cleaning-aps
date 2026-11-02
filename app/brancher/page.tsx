import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

const industries = [
  ["Kontor og administration", "Rolige arbejdsdage med faste rutiner, synlige standarder og rengøring uden for åbningstid.", "kontorer", "/images/industry-office.png"],
  ["Detailhandel og butikker", "Et rent butiksmiljø giver kunderne et bedre førstehåndsindtryk. Vi tilpasser opgaven til åbningstider og sæson.", "butikker", "/images/industry-retail.png"],
  ["Industri og produktion", "Sikker og systematisk rengøring af produktionsområder, personalefaciliteter og fællesarealer.", "industri", "/images/industry-production.png"],
  ["Lager og logistik", "Rengøring af lager, terminaler og personalerum, planlagt så logistikken ikke står stille.", "lager-logistik", "/images/industry-logistics.png"],
  ["Institutioner", "Grundig og tryg rengøring planlagt omkring børn, borgere og medarbejdere.", "institutioner", "/images/industry-institution.png"],
  ["Ejendomme og bolig", "Fast trappevask, flytterengøring, vinduer og ejendomsservice for boligforeninger og udlejere.", "ejendomme", "/images/industry-property.png"],
] as const

export const metadata: Metadata = {
  title: "Brancher | Rengøring til kontor, butik, industri og ejendomme – Success Cleaning",
  description: "Success Cleaning leverer rengøring til kontorer, butikker, industri, lager og logistik, institutioner og ejendomme i Midtjylland.",
  alternates: { canonical: "/brancher" },
}

export default function BrancherPage() {
  return <main className="bootstrap-page"><section className="bootstrap-hero"><div className="bootstrap-container"><span className="bootstrap-eyebrow">Brancher</span><h1>Rengøring, der passer til jeres branche.</h1><p>Fra kontoret i Aarhus til produktionshallen i Herning leverer vi professionel rengøring i hele Midtjylland.</p><div className="bootstrap-actions"><Link className="bootstrap-btn bootstrap-btn-primary" href="/tilbud">Indhent tilbud</Link><Link className="bootstrap-btn bootstrap-btn-outline" href="/services">Se services</Link></div></div></section><section className="bootstrap-container bootstrap-section"><div className="bootstrap-section-heading"><span className="bootstrap-eyebrow">Brancheområder</span><h2>Én partner. Seks brancher.</h2><p>Vi starter med jeres behov, arbejdsgange og kvalitetskrav — og bygger en løsning, der passer.</p></div><div className="bootstrap-card-grid">{industries.map(([title, text, slug, image]) => <article className="bootstrap-card" id={slug} key={slug} style={{ overflow: "hidden", paddingTop: 0 }}><div style={{ position: "relative", aspectRatio: "16 / 10", margin: "0 -24px 20px" }}><Image src={image} alt={`Rengøring inden for ${title.toLowerCase()}`} fill sizes="(max-width: 700px) 100vw, 33vw" style={{ objectFit: "cover" }} /></div><h3>{title}</h3><p>{text}</p><Link href={`/brancher/${slug}`}>Læs om {title.toLowerCase()}</Link></article>)}</div></section><section className="bootstrap-callout"><div className="bootstrap-container bootstrap-callout-inner"><div><span className="bootstrap-eyebrow">Midtjylland</span><h2>Har I brug for en fast rengøringspartner?</h2><p>Vi kommer gerne forbi og gennemgår jeres lokaler, rutiner og forventninger.</p></div><Link className="bootstrap-btn bootstrap-btn-primary" href="/kontakt">Book en gennemgang</Link></div></section></main>
}
