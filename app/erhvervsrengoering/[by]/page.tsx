import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, MapPin, Phone } from "lucide-react"
import { activeServices, siteContact } from "@/lib/site-data"
import { cities, cityBySlug, localBusinessSchema, siteUrl } from "@/lib/local-seo"
import "../../home-v2.css"

export function generateStaticParams() {
  return cities.map((city) => ({ by: city.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ by: string }> }): Promise<Metadata> {
  const { by } = await params
  const city = cityBySlug(by)
  if (!city) return {}
  return {
    title: city.kind === "region"
      ? `Erhvervsrengøring i ${city.name} | Success Cleaning`
      : `Erhvervsrengøring i ${city.name} | Kontor- og industrirengøring – Success Cleaning`,
    description: city.kind === "region"
      ? `Erhvervsrengøring i ${city.name}: faste aftaler til kontorer, virksomheder og ejendomme med fast kontaktperson. Se byerne vi dækker og få et gratis tilbud.`
      : `Professionel erhvervsrengøring i ${city.name}: kontorrengøring, butiksrengøring, industrirengøring og trappevask med fast kontaktperson. Få et gratis tilbud.`,
    alternates: { canonical: `/erhvervsrengoering/${city.slug}` },
    openGraph: {
      title: `Erhvervsrengøring i ${city.name} – Success Cleaning`,
      description: city.intro,
      url: `${siteUrl}/erhvervsrengoering/${city.slug}`,
      images: ["/images/svc-business.png"],
      locale: "da_DK",
    },
  }
}

export default async function CityPage({ params }: { params: Promise<{ by: string }> }) {
  const { by } = await params
  const city = cityBySlug(by)
  if (!city) notFound()

  const focusServices = city.focus.map((slug) => activeServices.find((s) => s.slug === slug)).filter((s) => s !== undefined)
  const nearby = city.nearby.map(cityBySlug).filter((c) => c !== undefined)

  const towns = (city.towns ?? []).map(cityBySlug).filter((c) => c !== undefined)
  const isRegion = city.kind === "region"

  const faqs = [
    ...(city.faqs ?? []),
    { q: `Leverer I rengøring i hele ${city.name}?`, a: `Ja. Vi dækker ${city.name} og omegn og planlægger besøgene, så de passer til jeres åbningstider og drift.` },
    { q: `Hvad koster erhvervsrengøring i ${city.name}?`, a: "Prisen afhænger af areal, lokaletype og frekvens. Efter en gratis gennemgang får I et fast og uforpligtende tilbud." },
    { q: "Får vi en fast kontaktperson?", a: "Ja. I har én kontaktperson, der kender jeres aftale og følger op på kvaliteten." },
  ]

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType: "Erhvervsrengøring",
      name: `Erhvervsrengøring i ${city.name}`,
      provider: { "@id": localBusinessSchema["@id"] },
      areaServed: { "@type": isRegion ? "AdministrativeArea" : "City", name: city.name },
      url: `${siteUrl}/erhvervsrengoering/${city.slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Forside", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Erhvervsrengøring", item: `${siteUrl}/services/erhvervsrengoering` },
        { "@type": "ListItem", position: 3, name: city.name, item: `${siteUrl}/erhvervsrengoering/${city.slug}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ]

  return (
    <main className="hx">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="hx-hero" style={{ minHeight: "clamp(520px, 70svh, 680px)" }}>
        <Image src="/images/svc-business.png" alt={`Professionel erhvervsrengøring i ${city.name} udført af Success Cleaning`} fill priority sizes="100vw" className="hx-hero-img" />
        <div className="hx-hero-wash" aria-hidden="true" />
        <div className="hx-wrap hx-hero-inner">
          <nav aria-label="Brødkrumme" className="hx-hero-phone" style={{ marginTop: 0, marginBottom: 20 }}>
            <Link href="/">Forside</Link><span aria-hidden="true">/</span><Link href="/rengoering-midtjylland">Erhvervsrengøring i Midtjylland</Link><span aria-hidden="true">/</span><span>{city.name}</span>
          </nav>
          <p className="hx-eyebrow hx-eyebrow-light"><MapPin className="size-4" aria-hidden="true" /> {city.name} og omegn</p>
          <h1 className="text-balance">Erhvervsrengøring i {city.name}</h1>
          <p className="hx-hero-lede text-pretty">{city.intro}</p>
          <div className="hx-actions">
            <Link href="/tilbud" className="hx-btn hx-btn-primary">Få et tilbud i {city.name} <ArrowRight className="size-4" aria-hidden="true" /></Link>
            <a href={siteContact.phoneHref} className="hx-btn hx-btn-ghost"><Phone className="size-4" aria-hidden="true" /> {siteContact.phoneDisplay}</a>
          </div>
        </div>
      </section>

      <section className="hx-section hx-wrap" aria-labelledby="services-title">
        <div className="hx-head">
          <div><p className="hx-eyebrow">Services i {city.name}</p><h2 id="services-title" className="text-balance">Rengøring, der passer til virksomheder i {city.name}</h2></div>
          <p className="text-pretty">{city.local}</p>
        </div>
        <div className="hx-service-grid">
          {focusServices.map((service) => (
            <Link href={`/services/${service.slug}`} className="hx-service" key={service.slug}>
              <div className="hx-service-img"><Image src={service.image} alt={`${service.title} i ${city.name}`} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" /></div>
              <div className="hx-service-body"><h3>{service.title} i {city.name}</h3><p>{service.description}</p><span>Læs mere <ArrowRight className="size-4" aria-hidden="true" /></span></div>
            </Link>
          ))}
        </div>
        {isRegion && towns.length > 0 && (
          <div style={{ marginTop: 32 }}>
            <h3>Byer i {city.name}, vi dækker</h3>
            <ul className="hx-cities">
              {towns.map((c) => (<li key={c.slug}><Link href={`/erhvervsrengoering/${c.slug}`}><MapPin className="size-4" aria-hidden="true" /> Erhvervsrengøring {c.name}</Link></li>))}
            </ul>
          </div>
        )}
        <Link href="/services" className="hx-link">Se alle services <ArrowRight className="size-4" aria-hidden="true" /></Link>
      </section>

      <section className="hx-why" aria-labelledby="how-title">
        <div className="hx-wrap hx-why-inner">
          <div className="hx-why-img"><Image src="/images/process-plan.png" alt={`Gennemgang af lokaler før opstart af rengøring i ${city.name}`} fill sizes="(max-width: 900px) 100vw, 45vw" /></div>
          <div>
            <p className="hx-eyebrow">Sådan kommer I i gang</p>
            <h2 id="how-title" className="text-balance">Fra gennemgang til fast rengøring i {city.name}</h2>
            <ol className="hx-reasons">
              <li><h3>Gratis gennemgang</h3><p>Vi besøger jeres lokaler i {city.name} og afklarer behov, tidspunkter og kvalitetskrav.</p></li>
              <li><h3>Klart tilbud og plan</h3><p>I får et fast tilbud med omfang, frekvens og pris – uden skjulte tillæg.</p></li>
              <li><h3>Opstart og opfølgning</h3><p>Vi starter efter aftalt plan, og jeres kontaktperson følger løbende op.</p></li>
            </ol>
          </div>
        </div>
      </section>

      <section className="hx-section hx-wrap hx-faq" aria-labelledby="faq-title">
        <div><p className="hx-eyebrow">Spørgsmål</p><h2 id="faq-title" className="text-balance">Rengøring i {city.name} – ofte stillede spørgsmål</h2></div>
        <div className="hx-faq-list">{faqs.map((f) => (<details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>))}</div>
      </section>

      <section className="hx-local" aria-labelledby="nearby-title">
        <div className="hx-wrap hx-local-inner">
          <div><p className="hx-eyebrow">Nærområdet</p><h2 id="nearby-title" className="text-balance">Vi gør også rent i nærheden af {city.name}</h2></div>
          <ul className="hx-cities">
            {nearby.map((c) => (<li key={c.slug}><Link href={`/erhvervsrengoering/${c.slug}`}><MapPin className="size-4" aria-hidden="true" /> Erhvervsrengøring {c.name}</Link></li>))}
          </ul>
        </div>
      </section>
    </main>
  )
}
