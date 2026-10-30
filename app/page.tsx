import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, Sparkles } from "lucide-react"
import PremiumCta from "@/components/premium-cta"
import "./home-editorial.css"

const services = [
  ["Kontorrengøring", "Professionel daglig eller ugentlig rengøring af kontorer, så medarbejdere og kunder møder et sundt arbejdsmiljø.", "/images/service-office-hero.png", "/services/kontorrengoering"],
  ["Industrirengøring", "Specialiseret rengøring af produktionshaller, industri og lager med fokus på sikkerhed og hygiejne.", "/images/service-industrial-hero.png", "/services/industrirengoering"],
  ["Ejendomsservice", "Grundig pleje af trappeopgange, fællesarealer og ejendomme, der altid skal fremstå indbydende.", "/images/service-property-hero.png", "/services/ejendomsservice"],
  ["Skræddersyede løsninger", "Vi tilpasser vores services til jeres behov. Ingen opgave er for stor eller for lille.", "/images/service-construction-hero.png", "/services"],
]

export default function HomePage() {
  return <main className="reference-home">
    <section className="reference-hero"><Image src="/images/home-editorial-hero.png" alt="Succes Cleaning medarbejder udfører rengøring i et moderne kontor" fill priority sizes="100vw" className="reference-hero-image" /><div className="reference-hero-wash" /><div className="reference-hero-content"><div className="reference-badge"><Sparkles className="size-4" /> Danmarks førende erhvervsrengøring</div><h1>Professionel<br /><span>Erhvervsrengøring</span><br />i Danmark</h1><p>Pålidelig rengøring til virksomheder — altid høj kvalitet.<br className="hidden sm:block" /> Vi leverer skræddersyede løsninger, der matcher jeres behov.</p><PremiumCta href="/kontakt">Få et tilbud <ArrowRight className="size-4" /></PremiumCta><div className="reference-stats"><span><strong>500+</strong> tilfredse kunder</span><span><strong>15+</strong> års erfaring</span><span><strong>98%</strong> tilfredshedsrate</span></div></div></section>
    <section className="reference-services"><p className="reference-kicker">Vores services</p><h2>Professionelle<br /><span>rengøringsløsninger</span></h2><p className="reference-lede">Vi tilbyder et bredt udvalg af professionelle rengøringsservices tilpasset erhvervslivet.</p><div className="reference-service-grid">{services.map(([title, text, image, href]) => <Link href={href} className="reference-service-card" key={title}><div className="reference-service-image"><Image src={image} alt={title} fill sizes="(max-width: 700px) 100vw, 25vw" /></div><div className="reference-service-copy"><h3>{title}</h3><p>{text}</p><span>Læs mere <ArrowRight className="size-4" /></span></div></Link>)}</div></section>
    <section className="reference-why"><div className="reference-why-copy"><p className="reference-kicker">Hvorfor vælge os</p><h2>Vi leverer <span>excellence</span><br /> i hver eneste opgave</h2><p>Med erfaring i branchen har vi opbygget et ry for pålidelighed, kvalitet og kundetilfredshed. Vi behandler jeres lokaler, som var de vores egne.</p><div className="reference-why-stats"><strong>500+<small>Tilfredse kunder</small></strong><strong>15+<small>Års erfaring</small></strong><strong>98%<small>Tilfredshed</small></strong></div><Link href="/om-os" className="reference-text-link">Lær mere om os <ArrowRight className="size-4" /></Link></div><div className="reference-why-image"><Image src="/images/home-people.png" alt="Succes Cleaning team arbejder sammen" fill sizes="(max-width: 800px) 100vw, 45vw" /></div></section>
    <section className="reference-bottom"><p className="reference-kicker">Klar til en renere hverdag?</p><h2>Lad os tale om<br /><span>jeres behov.</span></h2><PremiumCta href="/kontakt">Få et tilbud</PremiumCta></section>
  </main>
}
