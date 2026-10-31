import Image from "next/image"
import Link from "next/link"
import { Sparkles } from "lucide-react"
import PremiumCta from "@/components/premium-cta"
import "./home-editorial.css"

const services = [
  ["Kontorrengøring", "Professionel daglig eller ugentlig rengøring af kontorer, så medarbejdere og kunder møder et sundt arbejdsmiljø.", "/images/service-office-hero.png", "/services/kontorrengoering"],
  ["Industrirengøring", "Specialiseret rengøring af produktionshaller, industri og lager med fokus på sikkerhed og hygiejne.", "/images/service-industrial-hero.png", "/services/industri"],
  ["Ejendomsservice", "Grundig pleje af trappeopgange, fællesarealer og ejendomme, der altid skal fremstå indbydende.", "/images/service-property-hero.png", "/services/ejendomsservice"],
  ["Skræddersyede løsninger", "Vi tilpasser vores services til jeres behov. Ingen opgave er for stor eller for lille.", "/images/service-construction-hero.png", "/services"],
  ["Kantineservice", "Hygiejnisk rengøring af kantiner, køkkener og fælles spiseområder, så de altid er klar til brug.", "/images/service-office-hero.png", "/services"],
  ["Dødsbo & rydning", "Respektfuld og grundig hjælp til rydning og rengøring, når situationen kræver ekstra omsorg.", "/images/service-property-hero.png", "/services"],
  ["Private hjem", "Fleksibel rengøring til private hjem med samme grundighed og pålidelighed som vores erhvervsløsninger.", "/images/service-industrial-hero.png", "/services"],
]

export default function HomePage() {
  return <main className="reference-home">
    <section className="reference-hero"><Image src="/images/home-editorial-hero.png" alt="Succes Cleaning medarbejder udfører rengøring i et moderne kontor" fill priority sizes="100vw" className="reference-hero-image" /><div className="reference-hero-wash" /><div className="reference-hero-content"><div className="reference-badge"><Sparkles className="size-4" /> Erhvervsrengøring i hele Midtjylland</div><h1>Rene rammer.<br /><span>Stabil drift.</span></h1><p>Professionel erhvervsrengøring og facility service til virksomheder i hele Midtjylland.<br className="hidden sm:block" /> Et fast team, høj kvalitet og løsninger, der fungerer i hverdagen.</p><div className="reference-hero-actions"><PremiumCta href="/kontakt">Indhent tilbud</PremiumCta><Link href="/services" className="reference-hero-secondary">Se vores services</Link></div><div className="reference-stats"><span><strong>600+</strong> opgaver om året</span><span><strong>20+</strong> års erfaring</span><span><strong>100%</strong> tilfredshedsgaranti</span></div></div></section>
    <section className="reference-services"><p className="reference-kicker">Vores services</p><h2>Professionelle<br /><span>rengøringsløsninger</span></h2><p className="reference-lede">Vi tilbyder et bredt udvalg af professionelle rengøringsservices tilpasset erhvervslivet.</p><div className="reference-service-grid">{services.map(([title, text, image, href]) => <Link href={href} className="reference-service-card" key={title}><div className="reference-service-image"><Image src={image} alt={title} fill sizes="(max-width: 700px) 100vw, 25vw" /></div><div className="reference-service-copy"><h3>{title}</h3><p>{text}</p><span>Læs mere</span></div></Link>)}</div></section>
    <section className="reference-why"><div className="reference-why-copy"><p className="reference-kicker">Hvorfor vælge os</p><h2>Vi leverer <span>excellence</span><br /> i hver eneste opgave</h2><p>Vi leverer miljøbevidst rengøring med engagerede medarbejdere og høj kvalitet. I får en fast samarbejdspartner, mulighed for aften- og weekendservice samt en 100% tilfredshedsgaranti. Vi vælger skånsomme, miljømærkede produkter, når opgaven tillader det, og tager ansvar for både mennesker og miljø.</p><div className="reference-why-stats"><strong>600+<small>Opgaver årligt</small></strong><strong>20+<small>Års erfaring</small></strong><strong>100%<small>Tilfredshedsgaranti</small></strong></div><Link href="/om-os" className="reference-text-link">Lær mere om os</Link></div><div className="reference-why-image"><Image src="/images/home-people.png" alt="Succes Cleaning team arbejder sammen" fill sizes="(max-width: 800px) 100vw, 45vw" /></div></section>
    <section className="reference-bottom"><p className="reference-kicker">Klar til en renere hverdag?</p><h2>Lad os tale om<br /><span>jeres behov.</span></h2><PremiumCta href="/kontakt">Få et tilbud</PremiumCta></section>
  </main>
}
