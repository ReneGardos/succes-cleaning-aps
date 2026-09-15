"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowDownRight, ArrowUpRight, Check, MoveUpRight } from "lucide-react"
import { useState } from "react"
import PremiumCta from "@/components/premium-cta"
import "./home-editorial.css"

const services = [
  { number: "01", title: "Erhvervsrengøring", text: "Daglig drift, der mærkes i de små detaljer.", image: "/images/home-editorial-hero.png", href: "/services/erhvervsrengoering" },
  { number: "02", title: "Industri & produktion", text: "Struktur og sikkerhed i miljøer, der skal fungere.", image: "/images/home-industry.png", href: "/services/industrirengoering" },
  { number: "03", title: "Ejendomsservice", text: "En synlig partner for bygninger med ansvar.", image: "/images/home-property.png", href: "/services/ejendomsservice" },
  { number: "04", title: "Vinduer & glas", text: "Klarhed i alle flader og alle møder.", image: "/images/service-window-hero.png", href: "/services/vinduespolering" },
  { number: "05", title: "Byggerengøring", text: "Fra sidste støv til klar aflevering.", image: "/images/home-construction.png", href: "/services/byggerengoering" },
  { number: "06", title: "Gulv & overflader", text: "Pleje, der beskytter jeres investering.", image: "/images/service-floor-hero.png", href: "/services/gulvpleje" },
]
const industries = ["Kontor", "Industri", "Ejendomme", "Byggeri", "Retail", "Restaurant", "Fitness"]

export default function HomePage() {
  const [activeService, setActiveService] = useState(services[0])
  return <main className="editorial-home">
    <section className="editorial-intro">
      <div className="hero-media"><Image src="/images/home-editorial-hero.png" alt="Professionel rengøringsmedarbejder arbejder med glas i et moderne dansk kontormiljø" fill priority loading="eager" sizes="100vw" className="hero-image" /><div className="hero-overlay" /></div>
      <div className="hero-panel"><p className="eyebrow"><span className="eyebrow-rule" /> Success Cleaning APS</p><h1>Rene<br /><em>rammer.</em><br />Stabil<br /><em>drift.</em></h1><p className="intro-lede">Professionel erhvervsrengøring og facility services til virksomheder, der forventer kvalitet, fleksibilitet og ordentlig service.</p><div className="intro-actions"><PremiumCta href="/kontakt">Få et tilbud</PremiumCta><Link href="/services" className="text-link">Se services <ArrowUpRight className="size-4" /></Link></div></div>
      <div className="hero-caption">01 / Professionel service<br />København</div><div className="intro-scroll"><ArrowDownRight className="size-4" /> Scroll for at se mere</div>
    </section>
    <section className="statement-section"><p className="eyebrow">Det ligger i detaljerne</p><div className="statement-grid"><h2>Rengøring skal<br /><em>bare fungere.</em></h2><div><p className="statement-copy">Når rammerne er rene, kan mennesker fokusere på det, de er bedst til. Vi tager ansvar for det omkring jer, så hverdagen kan flyde.</p><Link href="/om-os/vores-vision" className="text-link">Mød vores tilgang <ArrowUpRight className="size-4" /></Link></div></div><div className="detail-image"><Image src="/images/home-detail.png" alt="Detalje af professionel rengøring af glas og metal" fill sizes="(max-width: 900px) 100vw, 48vw" /></div><div className="detail-points">{[["01", "Grundighed"], ["02", "Stabil kvalitet"], ["03", "Professionel service"]].map(([n, t]) => <div key={n}><span>{n}</span><strong>{t}</strong></div>)}</div></section>
    <section className="service-explorer"><div className="section-intro"><p className="eyebrow">Vores services</p><h2>Én partner.<br /><em>Flere løsninger.</em></h2><p>Vi løser det, der skal fungere i hverdagen — fra den daglige rengøring til de opgaver, der kræver ekstra præcision.</p></div><div className="explorer-layout"><div className="service-list">{services.map(service => <Link href={service.href} key={service.number} className={`service-row ${activeService.number === service.number ? "is-active" : ""}`} onMouseEnter={() => setActiveService(service)} onFocus={() => setActiveService(service)}><span>{service.number}</span><strong>{service.title}</strong><small>{service.text}</small><MoveUpRight className="size-5" /></Link>)}</div><div className="explorer-image"><Image src={activeService.image} alt={activeService.title} fill sizes="(max-width: 900px) 100vw, 45vw" key={activeService.image} /><span>{activeService.number} / {activeService.title}</span></div></div></section>
    <section className="practice-story"><div className="practice-image"><Image src="/images/home-practice.png" alt="Roligt moderne kontormiljø efter professionel service" fill sizes="(max-width: 900px) 100vw, 55vw" /></div><div className="practice-copy"><p className="eyebrow">Vores arbejde i praksis</p><h2>Når rengøring<br /><em>fungerer,</em><br />kan man mærke det.</h2><p>Det ses i lyset på gulvet, i roen på kontoret og i den tillid, der bygges over tid. Vi tror på, at godt arbejde ikke behøver larme.</p><Link href="/om-os/kvalitet" className="text-link">Se hvordan vi arbejder <ArrowUpRight className="size-4" /></Link></div></section>
    <section className="industry-section"><div className="industry-heading"><p className="eyebrow">Vi kender forskellige arbejdspladser</p><h2>Et godt resultat<br /><em>starter med kontekst.</em></h2></div><div className="industry-list">{industries.map((industry, i) => <Link href="/brancher" key={industry}><span>0{i + 1}</span><strong>{industry}</strong><ArrowUpRight className="size-5" /></Link>)}</div></section>
    <section className="quality-section"><div><p className="eyebrow">Kvalitet er en arbejdsmetode</p><h2>Vi kommer ikke bare<br />for at gøre rent.<br /><em>Vi kommer for at levere kvalitet.</em></h2></div><div className="quality-points">{["Faste rutiner", "Dokumentation", "Kvalitetstjek", "Fast kontaktperson", "Fleksibilitet"].map((item, i) => <div key={item}><Check className="size-4" /><span>0{i + 1}</span>{item}</div>)}</div></section>
    <section className="sustainability-story"><div className="sustainability-copy"><p className="eyebrow">Ansvar i praksis</p><h2>Det rigtige valg<br /><em>behøver ikke være højlydt.</em></h2><p>Vi arbejder med omtanke for materialer, dosering, transport og mennesker. Konkret, nøgternt og uden store ord.</p><Link href="/baeredygtighed" className="text-link">Læs om vores ansvar <ArrowUpRight className="size-4" /></Link></div><div className="sustainability-image"><Image src="/images/home-sustainability.png" alt="Materialer og genanvendelige tekstiler i ansvarlig rengøring" fill sizes="(max-width: 900px) 100vw, 45vw" /></div></section>
    <section className="closing-cta"><p className="eyebrow">Lad os tale om jeres hverdag</p><h2>Har I brug for en<br /><em>bedre rengøringsløsning?</em></h2><PremiumCta href="/kontakt">Få et tilbud</PremiumCta></section>
  </main>
}
