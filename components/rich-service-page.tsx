import Image from "next/image"
import Link from "next/link"
import { articles } from "@/lib/articles"
import { serviceContent, type ServiceContent } from "@/lib/service-content"
import "./rich-service-page.css"

const detailImages: Record<string, string> = {
  erhvervsrengoering: "/images/dt-business.png",
  kontorrengoering: "/images/dt-office.png",
  butiksrengoring: "/images/dt-retail.png",
  institutionsrengoring: "/images/dt-institution.png",
  industrirengoering: "/images/dt-industrial.png",
  ejendomsservice: "/images/dt-property.png",
  trappevask: "/images/dt-staircase.png",
  vinduespolering: "/images/dt-window.png",
  hovedrengoering: "/images/dt-deep-cleaning.png",
  flytterengoering: "/images/dt-moving.png",
  specialrengoering: "/images/dt-specialist.png",
}

const heroImages: Record<string, string> = {
  erhvervsrengoering: "/images/svc-business.png",
}

export function RichServicePage({ service }: { service: ServiceContent }) {
  const heroImage = heroImages[service.slug] ?? service.image
  const detailImage = detailImages[service.slug] ?? service.image
  const related = service.related.map((slug) => serviceContent[slug]).filter(Boolean)

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.metaDescription,
      serviceType: service.title,
      areaServed: { "@type": "AdministrativeArea", name: "Midtjylland" },
      provider: {
        "@type": "LocalBusiness",
        name: "Success Cleaning ApS",
        email: "info@successcleaningaps.dk",
        url: "https://www.successcleaningaps.dk",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ]

  return (
    <main className="bootstrap-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="bootstrap-hero structured-hero">
        <Image className="structured-hero-image" src={heroImage} alt="" fill priority sizes="100vw" />
        <div className="structured-hero-overlay" />
        <div className="bootstrap-container">
          <nav className="bootstrap-breadcrumb" aria-label="Brødkrummer">
            <Link href="/">Forside</Link>
            <span>/</span>
            <Link href="/services">Services</Link>
            <span>/</span>
            <span>{service.title}</span>
          </nav>
          <span className="bootstrap-eyebrow">{service.group}</span>
          <h1 className="text-balance">{service.h1}</h1>
          <p className="text-pretty">{service.intro}</p>
          <div className="bootstrap-actions">
            <Link className="bootstrap-btn bootstrap-btn-primary" href="/tilbud">
              Få et uforpligtende tilbud
            </Link>
            <Link className="bootstrap-btn bootstrap-btn-outline" href="/kontakt">
              Kontakt os
            </Link>
          </div>
        </div>
      </section>

      <section className="bootstrap-container bootstrap-section service-detail-media">
        <div>
          <span className="bootstrap-eyebrow">Om servicen</span>
          <h2 className="text-balance">{service.explanationHeading}</h2>
          {service.explanation.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="text-pretty">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="service-detail-media-image">
          <Image src={detailImage} alt={service.imageAlt} fill sizes="(max-width: 800px) 100vw, 50vw" />
        </div>
      </section>

      <section className="bootstrap-section bootstrap-section-muted">
        <div className="bootstrap-container">
          <div className="bootstrap-section-heading">
            <span className="bootstrap-eyebrow">Arbejdsområder</span>
            <h2>Det indgår i {service.title.toLowerCase()}</h2>
          </div>
          <div className="rs-areas">
            {service.areas.map((area) => (
              <article className="bootstrap-card" key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bootstrap-container bootstrap-section rs-split">
        <div>
          <span className="bootstrap-eyebrow">Fordele</span>
          <h2>Det får I ud af det</h2>
          <ul className="rs-benefits">
            {service.benefits.map((benefit) => (
              <li key={benefit.title}>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <aside className="rs-examples" aria-labelledby="rs-examples-heading">
          <h2 id="rs-examples-heading">Typiske lokaler og opgaver</h2>
          <ul>
            {service.examples.map((example) => (
              <li key={example}>{example}</li>
            ))}
          </ul>
          <Link className="bootstrap-btn bootstrap-btn-primary" href="/tilbud">
            Beskriv jeres opgave
          </Link>
        </aside>
      </section>

      <section className="bootstrap-section bootstrap-section-muted">
        <div className="bootstrap-container">
          <div className="bootstrap-section-heading">
            <span className="bootstrap-eyebrow">Forløbet</span>
            <h2>Sådan foregår det</h2>
          </div>
          <ol className="rs-process">
            {service.process.map((step, index) => (
              <li key={step.title}>
                <span className="rs-step" aria-hidden="true">
                  {index + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bootstrap-container bootstrap-section">
        <div className="bootstrap-section-heading">
          <span className="bootstrap-eyebrow">Spørgsmål og svar</span>
          <h2>Ofte stillede spørgsmål om {service.title.toLowerCase()}</h2>
        </div>
        <div className="service-faq">
          {service.faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
        <p className="mt-6 text-pretty text-muted-foreground">Vi leverer {service.title.toLowerCase()} fra Silkeborg i hele Midtjylland. Se <Link href="/rengoering-midtjylland" className="font-medium text-[#927039] underline">erhvervsrengøring i Midtjylland</Link> eller vælg by: <Link href="/erhvervsrengoering/silkeborg" className="underline">Silkeborg</Link>, <Link href="/erhvervsrengoering/herning" className="underline">Herning</Link>, <Link href="/erhvervsrengoering/aarhus" className="underline">Aarhus</Link>, <Link href="/erhvervsrengoering/viborg" className="underline">Viborg</Link>.</p>
      </section>

      {related.length > 0 && (
        <section className="bootstrap-container bootstrap-section">
          <div className="bootstrap-section-heading">
            <span className="bootstrap-eyebrow">Relaterede services</span>
            <h2>Det kombinerer kunder ofte med</h2>
          </div>
          <div className="rs-related">
            {related.map((item) => (
              <Link key={item.slug} href={`/services/${item.slug}`} className="rs-related-card">
                <div className="rs-related-image">
                  <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 800px) 100vw, 33vw" />
                </div>
                <div className="rs-related-body">
                  <h3>{item.title}</h3>
                  <p>{item.intro}</p>
                  <span className="rs-related-link">Læs om {item.title.toLowerCase()}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
      {articles.some((a) => a.services.includes(service.slug)) && (
        <section className="bootstrap-container bootstrap-section">
          <div className="bootstrap-section-heading">
            <span className="bootstrap-eyebrow">Viden</span>
            <h2>Læs mere om {service.title.toLowerCase()}</h2>
          </div>
          <ul className="flex flex-col gap-2">
            {articles.filter((a) => a.services.includes(service.slug)).map((a) => (
              <li key={a.slug}><Link href={`/viden/${a.slug}`} className="font-medium text-[#927039] underline">{a.title}</Link></li>
            ))}
          </ul>
        </section>
      )}
    </main>
  )
}
