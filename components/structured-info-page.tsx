import Image from "next/image"
import Link from "next/link"

type InfoCard = { title: string; text: string }

function getPageImage(title: string) {
  const normalizedTitle = title.toLowerCase()
  if (normalizedTitle.includes("vision")) return "/images/page-vision.png"
  if (normalizedTitle.includes("værdier")) return "/images/page-values.png"
  if (normalizedTitle.includes("historie")) return "/images/page-history.png"
  if (normalizedTitle.includes("kvalitet")) return "/images/page-quality.png"
  if (normalizedTitle.includes("tilfredshed")) return "/images/page-satisfaction.png"
  if (normalizedTitle.includes("miljøpolitik") || normalizedTitle.includes("miljø")) return "/images/page-environment.png"
  if (normalizedTitle.includes("socialt ansvar")) return "/images/page-social-responsibility.png"
  if (normalizedTitle.includes("trivsel")) return "/images/page-wellbeing.png"
  if (normalizedTitle.includes("planlægning")) return "/images/page-planning.png"
  if (normalizedTitle.includes("opstart")) return "/images/page-startup.png"
  if (normalizedTitle.includes("opfølgning")) return "/images/page-follow-up.png"
  if (normalizedTitle.includes("aftaler")) return "/images/page-agreements.png"
  if (normalizedTitle.includes("medarbejder")) return "/images/page-employees.png"
  if (normalizedTitle.includes("fuldtidsjob") || normalizedTitle.includes("deltidsjob")) return "/images/page-careers.png"
  if (normalizedTitle.includes("guide") || normalizedTitle.includes("viden")) return "/images/page-guides.png"
  if (normalizedTitle.includes("pris")) return "/images/page-pricing.png"
  if (normalizedTitle.includes("kontakt")) return "/images/page-contact.png"
  if (normalizedTitle.includes("team" ) || normalizedTitle.includes("medarbejder") || normalizedTitle.includes("historie") || normalizedTitle.includes("værdier")) return "/images/about-team-hero.png"
  if (normalizedTitle.includes("reference") || normalizedTitle.includes("kunde") || normalizedTitle.includes("tilfredshed")) return "/images/cases-hero.png"
  if (normalizedTitle.includes("miljø") || normalizedTitle.includes("ansvar") || normalizedTitle.includes("trivsel")) return "/images/industries-hero.png"
  if (normalizedTitle.includes("arbejder") || normalizedTitle.includes("aftale") || normalizedTitle.includes("opstart") || normalizedTitle.includes("planlæg") || normalizedTitle.includes("opfølg")) return "/images/knowledge-hero.png"
  if (normalizedTitle.includes("karriere") || normalizedTitle.includes("job")) return "/images/about-team-hero.png"
  return "/images/office-cleaning.jpg"
}
export default function StructuredInfoPage({ eyebrow, title, intro, cards, image, imageAlt = "Professionel rengøring i moderne erhvervslokaler", cta = "Kontakt os", ctaHref = "/kontakt" }: { eyebrow: string; title: string; intro: string; cards: InfoCard[]; image?: string; imageAlt?: string; cta?: string; ctaHref?: string }) { return <main className="bootstrap-page"><section className="bootstrap-hero structured-hero"><Image className="structured-hero-image" src={image ?? getPageImage(title)} alt="" fill priority sizes="100vw" /><div className="structured-hero-overlay" /><div className="bootstrap-container"><span className="bootstrap-eyebrow">{eyebrow}</span><h1>{title}</h1><p>{intro}</p><div className="bootstrap-actions"><Link className="bootstrap-btn bootstrap-btn-primary" href={ctaHref}>{cta}</Link><Link className="bootstrap-btn bootstrap-btn-outline" href="/tilbud">Indhent tilbud</Link></div></div></section><section className="bootstrap-container bootstrap-section structured-media-section"><div className="structured-media-copy"><span className="bootstrap-eyebrow">Success Cleaning</span><h2>Rene rammer, der fungerer i hverdagen.</h2><p>Vi kombinerer tydelige aftaler, praktisk planlægning og professionel udførelse.</p></div><div className="structured-media-image"><Image src={image ?? getPageImage(title)} alt={imageAlt} fill sizes="(max-width: 800px) 100vw, 50vw" /></div></section><section className="bootstrap-container bootstrap-section"><div className="bootstrap-card-grid">{cards.map((card,index)=><article className="bootstrap-card" key={card.title}><span className="bootstrap-card-number">{String(index+1).padStart(2,"0")}</span><h2>{card.title}</h2><p>{card.text}</p></article>)}</div></section><section className="bootstrap-callout"><div className="bootstrap-container bootstrap-callout-inner"><div><span className="bootstrap-eyebrow">Success Cleaning</span><h2>Rene rammer. Stabil drift.</h2><p>Vi hjælper virksomheder, ejendomme og institutioner i hele Midtjylland.</p></div><Link className="bootstrap-btn bootstrap-btn-primary" href="/kontakt">Tal med os</Link></div></section></main> }
