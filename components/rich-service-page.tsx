import Image from "next/image"
import Link from "next/link"
import { serviceContent, type ServiceContent } from "@/lib/service-content"
import "./rich-service-page.css"

const detailImages: Record<string, string> = {
  erhvervsrengoering: "/images/detail-business.png",
  kontorrengoering: "/images/detail-office.png",
  butiksrengoring: "/images/detail-retail.png",
  institutionsrengoring: "/images/detail-institution.png",
  industrirengoering: "/images/detail-industrial.png",
  ejendomsservice: "/images/detail-property.png",
  trappevask: "/images/detail-staircase.png",
  vinduespolering: "/images/detail-window.png",
  hovedrengoering: "/images/detail-deep-cleaning.png",
  flytterengoering: "/images/detail-moving.png",
  specialrengoering: "/images/detail-specialist.png",
}

const heroImages: Record<string, string> = {
  erhvervsrengoering: "/images/service-business-hero.png",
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

      <section className="bootstrap-callout">
        <div className="bootstrap-container bootstrap-callout-inner">
          <div>
            <span className="bootstrap-eyebrow">Klar til næste skridt?</span>
            <h2>Få et tilbud på {service.title.toLowerCase()}</h2>
            <p>Fortæl os om jeres lokaler og behov, så vender vi tilbage med et konkret oplæg.</p>
          </div>
          <Link className="bootstrap-btn bootstrap-btn-primary" href="/tilbud">
            Få et uforpligtende tilbud
          </Link>
        </div>
      </section>
    </main>
  )
}
