import Image from "next/image"
import Link from "next/link"

function getPageImage(title: string) {
  const normalizedTitle = title.toLowerCase()
  if (normalizedTitle.includes("pris") || normalizedTitle.includes("beregner")) return "/images/page-pricing.png"
  if (normalizedTitle.includes("kontakt")) return "/images/page-contact.png"
  if (normalizedTitle.includes("karriere") || normalizedTitle.includes("job")) return "/images/page-careers.png"
  if (normalizedTitle.includes("miljø") || normalizedTitle.includes("bæredygt")) return "/images/page-environment.png"
  if (normalizedTitle.includes("kunde") || normalizedTitle.includes("reference")) return "/images/cases-hero.png"
  if (normalizedTitle.includes("medarbejder")) return "/images/page-employees.png"
  return "/images/knowledge-hero.png"
}

type BootstrapInfoPageProps = { eyebrow: string; title: string; intro: string; sections: Array<{ title: string; text: string }>; cta?: string }

export default function BootstrapInfoPage({ eyebrow, title, intro, sections, cta = "Kontakt os" }: BootstrapInfoPageProps) {
  return <main className="bootstrap-page"><section className="bootstrap-hero"><div className="bootstrap-container"><span className="bootstrap-eyebrow">{eyebrow}</span><h1>{title}</h1><p>{intro}</p><div className="my-8 overflow-hidden rounded-xl border border-border/60 shadow-lg"><Image src={getPageImage(title)} alt="" width={1280} height={720} className="h-48 w-full object-cover sm:h-64" priority /></div><div className="bootstrap-actions"><Link className="bootstrap-btn bootstrap-btn-primary" href="/kontakt">{cta}</Link><Link className="bootstrap-btn bootstrap-btn-outline" href="/services">Se services</Link></div></div></section><section className="bootstrap-container bootstrap-section"><div className="bootstrap-card-grid">{sections.map((section, index) => <article className="bootstrap-card" key={section.title}><span className="bootstrap-card-number">{String(index + 1).padStart(2, "0")}</span><h3>{section.title}</h3><p>{section.text}</p></article>)}</div></section><section className="bootstrap-callout"><div className="bootstrap-container bootstrap-callout-inner"><div><span className="bootstrap-eyebrow">Success Cleaning / Midtjylland</span><h2>En løsning, der fungerer i hverdagen.</h2><p>Vi tilpasser frekvens, kvalitet og ansvar til jeres virksomhed.</p></div><Link className="bootstrap-btn bootstrap-btn-primary" href="/kontakt">Indhent tilbud</Link></div></section></main>
}
