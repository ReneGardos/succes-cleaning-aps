import Image from "next/image"
import Link from "next/link"
import { ArrowDownRight, ArrowUpRight, Check } from "lucide-react"
import PremiumCta from "@/components/premium-cta"
import "./home-editorial.css"

const services = [
  ["01", "Erhverv", "Rene kontorer. Rolige arbejdsdage.", "/services/erhvervsrengoering"],
  ["02", "Industri", "Struktur, sikkerhed og stabil drift.", "/services/industrirengoering"],
  ["03", "Ejendomme", "Fællesarealer, der altid er i orden.", "/services/ejendomsservice"],
  ["04", "Special", "Vinduer, gulve og de svære detaljer.", "/services/vinduespolering"],
]

export default function HomePage() {
  return <main className="new-home">
    <section className="new-hero">
      <div className="new-hero-image"><Image src="/images/home-editorial-hero.png" alt="Rengøringsmedarbejder arbejder i et moderne dansk kontormiljø" fill priority sizes="100vw" className="new-cover" /></div>
      <div className="new-hero-shade" />
      <div className="new-hero-top"><span>SUCCESS CLEANING APS</span><span>ERHVERVSRENGØRING / FACILITY</span></div>
      <div className="new-hero-content"><p className="new-overline">Rengøring, der giver plads</p><h1>Rene<br /><i>rammer.</i></h1><div className="new-hero-bottom"><p>Vi holder jeres arbejdsplads ren, velfungerende og klar til dagen.</p><div><PremiumCta href="/kontakt">Få et tilbud</PremiumCta><Link href="/services" className="new-ghost-link">Se løsninger <ArrowUpRight className="size-4" /></Link></div></div></div><div className="new-hero-scroll"><ArrowDownRight className="size-4" /> Scroll</div>
    </section>

    <section className="new-manifesto"><div className="new-manifesto-number">01</div><div><p className="new-overline">Det er enkelt</p><h2>Jeres hverdag.<br /><i>Vores ansvar.</i></h2><p className="new-manifesto-text">Success Cleaning er en rolig, professionel partner for virksomheder, der vil have rengøring til at fungere uden friktion. Vi møder til tiden, holder aftalerne og følger op.</p><Link href="/om-os" className="new-dark-link">Læs om os <ArrowUpRight className="size-4" /></Link></div></section>

    <section className="new-services"><div className="new-services-head"><p className="new-overline">Det vi løser</p><h2>Én partner.<br /><i>Flere behov.</i></h2><Link href="/services" className="new-dark-link">Se alle services <ArrowUpRight className="size-4" /></Link></div><div className="new-service-list">{services.map(([number, title, text, href]) => <Link href={href} className="new-service-row" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p><ArrowUpRight className="size-5" /></Link>)}</div></section>

    <section className="new-feature"><div className="new-feature-image"><Image src="/images/home-practice.png" alt="Lyst velholdt kontor efter rengøring" fill sizes="(max-width: 800px) 100vw, 58vw" className="new-cover" /></div><div className="new-feature-panel"><p className="new-overline">Kvalitet i praksis</p><h2>Det gode<br /><i>arbejde ses.</i></h2><p>På gulvet. I glasset. I den ro, der opstår, når tingene bare fungerer.</p><div className="new-proof">{["Fast kontaktperson", "Faste kvalitetsrutiner", "Fleksibel service"].map(item => <span key={item}><Check className="size-4" />{item}</span>)}</div><Link href="/om-os/kvalitet" className="new-light-link">Vores kvalitetsløfte <ArrowUpRight className="size-4" /></Link></div></section>

    <section className="new-close"><p className="new-overline">Næste skridt</p><h2>Skal vi gøre<br /><i>jeres dag lettere?</i></h2><PremiumCta href="/kontakt">Lad os tale sammen</PremiumCta><small>SUCCESS CLEANING APS · DANMARK</small></section>
  </main>
}
