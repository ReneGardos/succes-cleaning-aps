"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, MoveUpRight } from "lucide-react"
import PremiumCta from "@/components/premium-cta"
import "./home-editorial.css"

const services = [
  { number: "01", title: "Erhvervsrengøring", text: "Daglig rengøring, der holder kontoret klart og arbejdsdagen i gang.", image: "/images/service-office-hero.png", href: "/services/erhvervsrengoering" },
  { number: "02", title: "Industrirengøring", text: "Sikker og struktureret rengøring til produktion, lager og drift.", image: "/images/service-industrial-hero.png", href: "/services/industrirengoering" },
  { number: "03", title: "Ejendomsservice", text: "Stabile rammer og synlig service for ejendomme og fællesarealer.", image: "/images/service-property-hero.png", href: "/services/ejendomsservice" },
  { number: "04", title: "Vinduespolering", text: "Klarhed i glas, facader og de flader, der møder jeres kunder.", image: "/images/service-window-hero.png", href: "/services/vinduespolering" },
  { number: "05", title: "Byggerengøring", text: "Fra byggestøv til klar aflevering med styr på den sidste detalje.", image: "/images/service-construction-hero.png", href: "/services/byggerengoering" },
  { number: "06", title: "Gulvpleje", text: "Vedligeholdelse, der beskytter materialer og jeres investering.", image: "/images/service-floor-hero.png", href: "/services/gulvpleje" },
]

const industries = ["Kontor", "Industri & produktion", "Ejendomme", "Byggeri", "Detail & klinik", "Lager & logistik"]

export default function HomePage() {
  return <main className="homepage-v2">
    <section className="v2-hero">
      <div className="v2-hero-copy">
        <p className="eyebrow"><span className="eyebrow-rule" /> Success Cleaning APS</p>
        <h1>Rene rammer.<br /><em>Stabil drift.</em></h1>
        <p className="v2-lede">Professionel erhvervsrengøring og facility services til virksomheder, der forventer kvalitet, fleksibilitet og ordentlig service.</p>
        <div className="v2-actions"><PremiumCta href="/kontakt">Få et tilbud</PremiumCta><Link href="/services" className="v2-text-link">Se services <ArrowRight className="size-4" /></Link></div>
      </div>
      <div className="v2-hero-image"><Image src="/images/home-editorial-hero.png" alt="Rengøringsmedarbejder rengør glas i et moderne dansk kontormiljø" fill priority sizes="(max-width: 900px) 100vw, 58vw" className="v2-image" /><div className="v2-brand-stamp">SUCCESS<br /><span>CLEANING APS</span></div><div className="v2-image-label">Professionel service<br />i praksis</div></div>
    </section>

    <section className="v2-statement"><p className="eyebrow">Det skal bare fungere</p><div><h2>Rengøring er ikke<br /><em>det, I skal tænke på.</em></h2><p>Vi tager ansvar for det omkring jer, så medarbejdere, kunder og drift kan fokusere på det, der betyder noget.</p><Link href="/om-os/vores-vision" className="v2-text-link dark">Mød vores tilgang <ArrowRight className="size-4" /></Link></div></section>

    <section className="v2-services"><div className="v2-section-heading"><div><p className="eyebrow">Én partner. Flere løsninger.</p><h2>Services, der<br /><em>bare fungerer.</em></h2></div><p>Fra daglig erhvervsrengøring til specialiserede facility services — vi tilpasser løsningen til jeres virksomhed.</p></div><div className="v2-service-grid">{services.map((service, index) => <Link href={service.href} key={service.number} className={`v2-service-card ${index === 0 ? "featured" : ""}`}><div className="v2-card-image"><Image src={service.image} alt={`${service.title} hos Success Cleaning`} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" /><span>{service.number}</span><small>SUCCESS CLEANING APS</small></div><div className="v2-card-copy"><h3>{service.title}</h3><p>{service.text}</p><MoveUpRight className="size-5" /></div></Link>)}</div></section>

    <section className="v2-practice"><div className="v2-practice-image"><Image src="/images/home-practice.png" alt="Lyst kontormiljø efter professionel rengøring" fill sizes="(max-width: 900px) 100vw, 55vw" /></div><div className="v2-practice-copy"><p className="eyebrow">Vores arbejde i praksis</p><h2>Godt arbejde<br /><em>behøver ikke larme.</em></h2><p>Det mærkes i roen på kontoret, i lyset på gulvet og i den tillid, der bygges over tid.</p><div className="v2-checks">{["Fast kontaktperson", "Faste rutiner", "Kvalitetstjek", "Fleksibilitet"].map(item => <span key={item}><Check className="size-4" />{item}</span>)}</div><Link href="/om-os/kvalitet" className="v2-text-link dark">Sådan arbejder vi <ArrowRight className="size-4" /></Link></div></section>

    <section className="v2-industries"><div><p className="eyebrow">Vi kender forskellige arbejdspladser</p><h2>Rigtige løsninger<br /><em>starter med kontekst.</em></h2></div><div className="v2-industry-list">{industries.map((industry, index) => <Link href="/brancher" key={industry}><span>0{index + 1}</span><strong>{industry}</strong><MoveUpRight className="size-5" /></Link>)}</div></section>

    <section className="v2-final"><p className="eyebrow">Lad os tale om jeres hverdag</p><h2>Skal vi gøre<br /><em>hverdagen lettere?</em></h2><PremiumCta href="/kontakt">Få et tilbud</PremiumCta></section>
  </main>
}
