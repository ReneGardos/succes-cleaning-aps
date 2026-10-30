import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, MoveUpRight } from "lucide-react"
import PremiumCta from "@/components/premium-cta"
import "./home-editorial.css"

const services = [
  ["Erhvervsrengøring", "Rene kontorer og stabile rutiner.", "/images/service-office-hero.png", "/services/erhvervsrengoering"],
  ["Industrirengøring", "Sikker rengøring til produktion og lager.", "/images/service-industrial-hero.png", "/services/industrirengoering"],
  ["Ejendomsservice", "Ordentlige fællesarealer hver dag.", "/images/service-property-hero.png", "/services/ejendomsservice"],
  ["Vinduespolering", "Klarhed i glas og facade.", "/images/service-window-hero.png", "/services/vinduespolering"],
  ["Byggerengøring", "Klar til aflevering.", "/images/service-construction-hero.png", "/services/byggerengoering"],
  ["Gulvpleje", "Vedligeholdelse med omtanke.", "/images/service-floor-hero.png", "/services/gulvpleje"],
]

export default function HomePage() {
  return (
    <main className="restart-home">
      <section className="restart-hero">
        <div className="restart-hero-copy">
          <p className="restart-kicker">Success Cleaning APS</p>
          <h1>Rene rammer.<br /><span>Stabil drift.</span></h1>
          <p className="restart-intro">Professionel erhvervsrengøring og facility services til virksomheder, der forventer kvalitet, fleksibilitet og ordentlig service.</p>
          <div className="restart-actions"><PremiumCta href="/kontakt">Få et tilbud</PremiumCta><Link href="/services" className="restart-link">Se vores services <ArrowRight className="size-4" /></Link></div>
        </div>
        <div className="restart-hero-photo"><Image src="/images/home-editorial-hero.png" alt="Professionel rengøringsmedarbejder i et moderne dansk kontormiljø" fill priority sizes="(max-width: 767px) 100vw, 58vw" className="restart-image" /><div className="restart-photo-mark">SUCCESS CLEANING APS</div></div>
      </section>

      <section className="restart-intro-section"><p className="restart-kicker">En partner, der tager ansvar</p><div><h2>Rengøring skal<br /><span>bare fungere.</span></h2><p>Vi skaber rene, trygge og velfungerende rammer, så jeres medarbejdere kan fokusere på deres arbejde. Én fast partner. Klare aftaler. Kvalitet, der kan mærkes.</p><Link href="/om-os" className="restart-link">Mød Success Cleaning <ArrowRight className="size-4" /></Link></div></section>

      <section className="restart-services"><div className="restart-section-head"><div><p className="restart-kicker">Én partner. Flere løsninger.</p><h2>Services, der<br /><span>holder hverdagen kørende.</span></h2></div><p>Fra den daglige rengøring til specialiserede facility services. Vi tilpasser altid løsningen til jeres bygning, mennesker og drift.</p></div><div className="restart-service-grid">{services.map(([title, text, image, href], index) => <Link className={`restart-service ${index === 0 ? "restart-service-featured" : ""}`} href={href} key={title}><div className="restart-service-image"><Image src={image} alt={`${title} hos Success Cleaning APS`} fill sizes="(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 33vw" /><small>SUCCESS CLEANING APS</small></div><div className="restart-service-copy"><div><h3>{title}</h3><p>{text}</p></div><MoveUpRight className="size-5" /></div></Link>)}</div></section>

      <section className="restart-proof"><div className="restart-proof-photo"><Image src="/images/home-practice.png" alt="Lyst og velholdt kontormiljø efter rengøring" fill sizes="(max-width: 767px) 100vw, 52vw" /></div><div className="restart-proof-copy"><p className="restart-kicker">Kvalitet i praksis</p><h2>Godt arbejde<br /><span>kan mærkes.</span></h2><p>Vi arbejder med faste rutiner, tydelig opfølgning og mennesker, der tager ansvar for resultatet.</p><ul>{["Fast kontaktperson", "Faste rutiner og kvalitetstjek", "Fleksibel service efter jeres behov"].map(item => <li key={item}><Check className="size-4" />{item}</li>)}</ul><Link href="/om-os/kvalitet" className="restart-link">Læs om vores kvalitet <ArrowRight className="size-4" /></Link></div></section>

      <section className="restart-cta"><p className="restart-kicker">Skal vi gøre jeres hverdag lettere?</p><h2>Fortæl os om<br /><span>jeres behov.</span></h2><PremiumCta href="/kontakt">Kontakt os</PremiumCta></section>
    </main>
  )
}
