import type { Metadata } from "next"
import { pageMeta } from "@/lib/seo"
import Image, { getImageProps } from "next/image"
import Link from "next/link"
import { ArrowRight, CalendarCheck, Handshake, MapPin, Phone, ShieldCheck, UserRound } from "lucide-react"
import { activeServices, siteContact } from "@/lib/site-data"
import { cities } from "@/lib/local-seo"
import "./home-v2.css"

export const metadata: Metadata = pageMeta({
  title: "Success Cleaning – rengøringsfirma og erhvervsrengøring i Silkeborg",
  description: "Rengøringsfirma fra Silkeborg med erhvervsrengøring i hele Midtjylland: kontor-, butiks- og industrirengøring med fast kontaktperson. Få et gratis tilbud.",
  path: "/",
  image: "/images/hero-team-blue.png",
})

const featuredSlugs = ["erhvervsrengoering", "kontorrengoering", "industrirengoering", "butiksrengoring", "institutionsrengoring", "ejendomsservice"]
// Photos from Google Drive (success-cleaning-assets/homepage) for the homepage service cards
const homeServiceImages: Record<string, { src: string; alt: string }> = {
  kontorrengoering: { src: "/images/home/home-services-office.jpg", alt: "Professionelt rengøringsarbejde i moderne dansk erhvervskontor" },
  industrirengoering: { src: "/images/home/home-services-industrial.jpg", alt: "Rengøringsteam udfører industriel rengøring i lager- og produktionshal" },
}

const featured = featuredSlugs.map((slug) => activeServices.find((s) => s.slug === slug)).filter((s) => s !== undefined)

const trust = [
  { icon: UserRound, label: "Personlig kontakt", text: "Én fast kontaktperson" },
  { icon: CalendarCheck, label: "Fleksible aftaler", text: "Tider efter jeres drift" },
  { icon: ShieldCheck, label: "Aftalt kvalitet", text: "Tydelig standard og opfølgning" },
  { icon: MapPin, label: "Midtjylland", text: "Base i Silkeborg" },
]

const reasons = [
  { title: "Én kontaktperson, der kender jer", text: "I taler altid med den samme person, som kender jeres lokaler, aftaler og forventninger. Ændringer bliver håndteret hurtigt og uden omveje." },
  { title: "En plan, der passer til jeres hverdag", text: "Vi lægger rengøringen, hvor den forstyrrer mindst – før åbning, efter lukketid eller i rolige perioder – og justerer, når jeres behov ændrer sig." },
  { title: "Kvalitet, der følges op", text: "Vi aftaler en klar standard for hvert område og følger op med jer løbende, så kvaliteten er stabil fra første uge og fremad." },
]

const steps = [
  { title: "Første kontakt", text: "I fortæller om jeres lokaler og behov – via telefon, mail eller formular." },
  { title: "Gennemgang", text: "Vi besøger jer og ser lokaler, overflader og arbejdsgange." },
  { title: "Tilbud og plan", text: "I får et klart tilbud med omfang, frekvens og pris." },
  { title: "Opstart", text: "Vi starter op efter en aftalt plan og introducerer teamet." },
  { title: "Opfølgning", text: "Løbende dialog og kvalitetstjek sikrer det aftalte niveau." },
]

const industries = [
  { title: "Kontor og administration", slug: "kontorer", image: "/images/ind-office.png", alt: "Rengøring af mødelokale i et moderne kontor" },
  { title: "Detailhandel og butikker", slug: "butikker", image: "/images/ind-retail.png", alt: "Gulvvask ved kasseområdet i en butik" },
  { title: "Industri og produktion", slug: "industri", image: "/images/ind-production.png", alt: "Rengøring af personalefaciliteter i en produktionsvirksomhed" },
  { title: "Lager og logistik", slug: "lager-logistik", image: "/images/ind-logistics.png", alt: "Fejning mellem pallereoler på et lager" },
  { title: "Institutioner", slug: "institutioner", image: "/images/ind-institution.png", alt: "Rengøringsmedarbejder på gangen i en skole" },
  { title: "Ejendomme og bolig", slug: "ejendomme", image: "/images/ind-property.png", alt: "Pudsning af glasdør ved indgangen til en ejendom" },
]

const faqs = [
  { q: "Hvilke områder dækker Success Cleaning?", a: "Vi har base i Silkeborg og leverer erhvervsrengøring i hele Midtjylland – bl.a. Aarhus, Herning, Viborg, Randers, Horsens, Skanderborg, Ikast, Holstebro, Skive og Bjerringbro." },
  { q: "Hvad koster erhvervsrengøring?", a: "Prisen afhænger af areal, type af lokaler, frekvens og tidspunkt. Efter en gratis gennemgang får I et fast, uforpligtende tilbud, så I kender prisen på forhånd." },
  { q: "Kan rengøringen foregå uden for åbningstid?", a: "Ja. Vi planlægger efter jeres drift og kan gøre rent tidligt om morgenen, om aftenen eller i weekender, hvis det passer bedst." },
  { q: "Hvor hurtigt kan I starte?", a: "Når tilbuddet er accepteret, aftaler vi en opstartsdato. Ofte kan vi starte inden for kort tid, afhængigt af opgavens omfang." },
  { q: "Hvad er erhvervsrengøring?", a: "Erhvervsrengøring er fast, professionel rengøring af virksomhedens lokaler – fx kontorer, mødelokaler, køkken, toiletter, reception, lager og produktion – efter en aftalt plan og standard." },
  { q: "Er jeg bundet af en lang kontrakt?", a: "Vi laver tydelige og fleksible rengøringsaftaler. Vilkår og opsigelse fremgår klart af tilbuddet, inden I siger ja." },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
}

export default function HomePage() {
  const heroAltDesktop = "Professionel rengøringsmedarbejder i sort uniform tørrer skrivebord af i moderne skandinavisk kontor"
  const heroCommon = { fill: true, sizes: "100vw", quality: 80 } as const
  const { props: { srcSet: heroMobileSrcSet } } = getImageProps({ ...heroCommon, alt: "", src: "/images/home/home-hero-mobile.jpg" })
  const { props: heroDesktopProps } = getImageProps({ ...heroCommon, alt: heroAltDesktop, src: "/images/home/home-hero-desktop.jpg" })
  return (
    <main className="hx">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="hx-hero">
        <Image src="/images/brand/marine-gold-background.png" alt="" fill sizes="100vw" className="hx-hero-bg" aria-hidden="true" />
        <div className="hx-hero-wash" aria-hidden="true" />
        <div className="hx-hero-copy">
          <p className="hx-eyebrow hx-eyebrow-light">Erhvervsrengøring i Midtjylland</p>
          <h1 className="text-balance">Professionel erhvervsrengøring. <span>Rene rammer for en bedre arbejdsdag.</span></h1>
          <p className="hx-hero-lede text-pretty">Success Cleaning hjælper virksomheder i Midtjylland med professionel rengøring, der passer til deres lokaler, medarbejdere og daglige drift.</p>
          <div className="hx-actions">
            <Link href="/tilbud" className="hx-btn hx-btn-primary">Få et uforpligtende tilbud <ArrowRight className="size-4" aria-hidden="true" /></Link>
            <Link href="/services" className="hx-btn hx-btn-ghost">Se vores services</Link>
          </div>
          <a href={siteContact.phoneHref} className="hx-hero-phone"><Phone className="size-4" aria-hidden="true" /> Ring {siteContact.phoneDisplay}</a>
        </div>
        <div className="hx-hero-media">
          <picture>
            <source media="(max-width: 699px)" srcSet={heroMobileSrcSet} sizes="100vw" />
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img {...heroDesktopProps} className="hx-hero-photo" fetchPriority="high" loading="eager" />
          </picture>
        </div>
      </section>

      <section className="hx-trust" aria-label="Det kan I forvente">
        <ul className="hx-wrap hx-trust-list">
          {trust.map(({ icon: Icon, label, text }) => (
            <li key={label}><Icon className="size-5" aria-hidden="true" /><div><strong>{label}</strong><span>{text}</span></div></li>
          ))}
        </ul>
      </section>

      <section className="hx-section hx-wrap" aria-labelledby="services-title">
        <div className="hx-head">
          <div><p className="hx-eyebrow">Services</p><h2 id="services-title" className="text-balance">Rengøring til alle typer erhvervslokaler</h2></div>
          <p className="text-pretty">Fra daglig kontorrengøring til systematisk industrirengøring. Vælg en service, eller lad os sammensætte en samlet løsning.</p>
        </div>
        <div className="hx-service-grid">
          {featured.map((service) => (
            <Link href={`/services/${service.slug}`} className="hx-service" key={service.slug}>
              <div className="hx-service-img"><Image src={homeServiceImages[service.slug]?.src ?? service.image} alt={homeServiceImages[service.slug]?.alt ?? `${service.title} udført af Success Cleaning`} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" /></div>
              <div className="hx-service-body"><h3>{service.title}</h3><p>{service.description}</p><span>Læs om {service.title.toLowerCase()} <ArrowRight className="size-4" aria-hidden="true" /></span></div>
            </Link>
          ))}
        </div>
        <Link href="/services" className="hx-link">Se alle 11 services <ArrowRight className="size-4" aria-hidden="true" /></Link>
      </section>

      <section className="hx-why" aria-labelledby="why-title">
        <div className="hx-wrap hx-why-inner">
          <div className="hx-why-img"><Image src="/images/home/home-intro-cleaning.jpg" alt="Medarbejder fra Success Cleaning ApS udfører kontorrengøring på skrivebord" fill sizes="(max-width: 900px) 100vw, 45vw" /></div>
          <div>
            <p className="hx-eyebrow">Hvorfor Success Cleaning</p>
            <h2 id="why-title" className="text-balance">En rengøringspartner, I ikke behøver tænke over</h2>
            <ol className="hx-reasons">
              {reasons.map((r) => (<li key={r.title}><h3>{r.title}</h3><p>{r.text}</p></li>))}
            </ol>
          </div>
        </div>
      </section>

      <section className="hx-gear" aria-labelledby="gear-title">
        <div className="hx-wrap hx-gear-inner">
          <div className="hx-gear-copy">
            <p className="hx-eyebrow">Udstyr og materialer</p>
            <h2 id="gear-title" className="text-balance">Professionelt udstyr. Genkendelige medarbejdere.</h2>
            <p className="text-pretty">Vi arbejder med farvekodede mikrofiberklude og fladmopper, så hver overflade får den rigtige behandling, og der ikke overføres snavs mellem områder.</p>
            <p className="text-pretty">Vores medarbejdere bærer sort arbejdstøj med Success Cleaning-logoet, så jeres kolleger og gæster altid kan se, hvem der er i huset.</p>
            <ul className="hx-gear-list">
              <li>Farvekodede mikrofiberklude</li>
              <li>Fladmopper til skånsom gulvvask</li>
              <li>Skriftlig rengøringsplan til hver kunde</li>
            </ul>
          </div>
          <div className="hx-gear-visual">
            <div className="hx-gear-product"><Image src="/images/home/home-quality-control.jpg" alt="Medarbejder udfører kvalitetskontrol med tablet ved glasvægge i kontor" fill sizes="(max-width: 900px) 60vw, 22vw" /></div>
            <div className="hx-gear-photo"><Image src="/images/home/home-services-windows.jpg" alt="Rengøringsspecialist pudser store glaspartier på erhvervsbygning" fill sizes="(max-width: 900px) 50vw, 22vw" /></div>
            <div className="hx-gear-photo"><Image src="/images/home/home-cta-background.jpg" alt="Medarbejder i sort uniform tørrer bord af i mørkt skandinavisk erhvervsmiljø" fill sizes="(max-width: 900px) 50vw, 22vw" /></div>
          </div>
        </div>
      </section>

      <section className="hx-section hx-wrap" aria-labelledby="process-title">
        <div className="hx-head">
          <div><p className="hx-eyebrow">Sådan arbejder vi</p><h2 id="process-title" className="text-balance">Fra første samtale til stabil drift</h2></div>
          <p className="text-pretty">En enkel proces i fem trin, så I ved præcis, hvad der sker, og hvornår.</p>
        </div>
        <ol className="hx-steps">
          {steps.map((s, i) => (<li key={s.title}><span className="hx-step-n">{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></li>))}
        </ol>
        <Link href="/saadan-arbejder-vi" className="hx-link">Læs mere om vores proces <ArrowRight className="size-4" aria-hidden="true" /></Link>
      </section>

      <section className="hx-industries" aria-labelledby="industries-title">
        <div className="hx-wrap">
          <div className="hx-head hx-head-light">
            <div><p className="hx-eyebrow hx-eyebrow-light">Brancher</p><h2 id="industries-title" className="text-balance">Erfaring på tværs af brancher</h2></div>
            <p className="text-pretty">Hver branche har sine krav. Vi tilpasser metoder, tidspunkter og rutiner til jeres hverdag.</p>
          </div>
          <div className="hx-industry-grid">
            {industries.map((ind) => (
              <Link href={`/brancher/${ind.slug}`} className="hx-industry" key={ind.slug}>
                <Image src={ind.image} alt={ind.alt} fill sizes="(max-width: 700px) 100vw, 33vw" />
                <span>{ind.title} <ArrowRight className="size-4" aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="hx-section hx-wrap hx-about" aria-labelledby="about-title">
        <div>
          <p className="hx-eyebrow">Om Success Cleaning</p>
          <h2 id="about-title" className="text-balance">Et lokalt rengøringsfirma med fokus på ordentlighed</h2>
          <p className="text-pretty">Success Cleaning ApS er et rengøringsfirma med base på {siteContact.address} i {siteContact.city}. Vi arbejder for virksomheder, institutioner og ejendomme i hele Midtjylland og bygger vores samarbejder på tre værdier: ordentlighed, ansvar og samarbejde.</p>
          <ul className="hx-values"><li>Ordentlighed</li><li>Ansvar</li><li>Samarbejde</li></ul>
          <Link href="/om-os" className="hx-link">Mød Success Cleaning <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
        <div className="hx-about-img"><Image src="/images/home/home-team.jpg" alt="Team af kvindelige og mandlige medarbejdere fra Success Cleaning ApS i sort arbejdstøj" fill sizes="(max-width: 900px) 100vw, 45vw" /></div>
      </section>

      <section className="hx-local" aria-labelledby="local-title">
        <div className="hx-wrap hx-local-inner">
          <div>
            <p className="hx-eyebrow">Lokalt i Midtjylland</p>
            <h2 id="local-title" className="text-balance">Erhvervsrengøring tæt på jer</h2>
            <p className="text-pretty">Fra vores base i Silkeborg leverer vi erhvervsrengøring i hele Midtjylland – til kontorer, butikker, institutioner, lagre og produktion. Kort afstand betyder hurtig opstart, stabile teams og nem opfølgning. Find jeres by og se, hvordan vi hjælper lokale virksomheder.</p>
            <p className="text-pretty"><Link href="/rengoering-midtjylland" className="hx-link">Se erhvervsrengøring i hele Midtjylland <ArrowRight className="size-4" aria-hidden="true" /></Link></p>
          </div>
          <ul className="hx-cities">
            {cities.map((c) => (<li key={c.slug}><Link href={`/erhvervsrengoering/${c.slug}`}><MapPin className="size-4" aria-hidden="true" /> Rengøring {c.name}</Link></li>))}
          </ul>
        </div>
      </section>

      <section className="hx-section hx-wrap hx-faq" aria-labelledby="faq-title">
        <div><p className="hx-eyebrow">Spørgsmål og svar</p><h2 id="faq-title" className="text-balance">Ofte stillede spørgsmål om erhvervsrengøring</h2></div>
        <div className="hx-faq-list">
          {faqs.map((f) => (<details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>))}
        </div>
      </section>
    </main>
  )
}
