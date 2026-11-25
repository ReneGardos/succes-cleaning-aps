import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { pageMeta } from "@/lib/seo"

const logistics = {
  title: "Lager og logistik",
  text: "Effektiv rengøring af lager, terminaler og personalefaciliteter uden at sætte logistikken i stå.",
  services: ["Lager- og industrirengøring", "Gulvpleje", "Affaldsservice"],
  image: "/images/ind-logistics.png",
  imageAlt: "Rengøringsmedarbejder fejer gangen mellem høje pallereoler i et lager",
}

const branches = {
  kontorer: {
    title: "Kontorer og erhvervsejendomme",
    text: "Rene arbejdspladser giver ro, trivsel og et professionelt førstehåndsindtryk. Vi tilpasser rengøringen til jeres åbningstider og arbejdsgange.",
    services: ["Kontorrengøring", "Vinduespolering", "Hygiejneservice"],
    image: "/images/ind-office.png",
    imageAlt: "Rengøringsmedarbejder gør mødelokale klar efter et møde",
  },
  industri: {
    title: "Industri og produktion",
    text: "Produktionsmiljøer kræver struktur, sikkerhed og respekt for driften. Vi planlægger rengøringen, så den passer til jeres flow.",
    services: ["Industrirengøring", "Gulvpleje", "Periodisk rengøring"],
    image: "/images/ind-production.png",
    imageAlt: "Rengøring af omklædning og personalefaciliteter ved en produktionsvirksomhed",
  },
  butikker: {
    title: "Butikker og detailhandel",
    text: "Butikken skal være klar, når kunderne kommer. Vi arbejder diskret, fleksibelt og med fokus på de flader, kunden møder.",
    services: ["Butiksrengøring", "Vinduespolering", "Hovedrengøring"],
    image: "/images/ind-retail.png",
    imageAlt: "Gulvvask ved kasseområdet i en butik før åbning",
  },
  institutioner: {
    title: "Institutioner",
    text: "Rengøring i institutioner skal være grundig, tryg og planlagt omkring børn, borgere og medarbejdere.",
    services: ["Hygiejneservice", "Daglig rengøring", "Periodisk rengøring"],
    image: "/images/ind-institution.png",
    imageAlt: "Rengøringsmedarbejder med rengøringsvogn på gangen i en skole",
  },
  ejendomme: {
    title: "Boligforeninger og ejendomme",
    text: "Fællesarealer, opgange og ejendomme fungerer bedre med en fast plan og en partner, der følger op.",
    services: ["Trappevask", "Ejendomsservice", "Flytterengøring"],
    image: "/images/ind-property.png",
    imageAlt: "Pudsning af glasdør ved indgangen til en boligforening",
  },
  lager: logistics,
  "lager-logistik": logistics,
} as const

export function generateStaticParams() {
  return Object.keys(branches).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const branch = branches[slug as keyof typeof branches]
  if (!branch) return {}
  const canonicalSlug = slug === "lager" ? "lager-logistik" : slug
  return pageMeta({
    title: `Rengøring til ${branch.title.toLowerCase()} i Midtjylland`,
    description: `${branch.text} Success Cleaning – erhvervsrengøring i Silkeborg, Aarhus, Herning og hele Midtjylland.`,
    path: `/brancher/${canonicalSlug}`,
    image: branch.image,
  })
}

export default async function BranchDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const branch = branches[slug as keyof typeof branches]
  if (!branch) notFound()

  return (
    <main className="bootstrap-page">
      <section className="bootstrap-hero structured-hero">
        <Image className="structured-hero-image" src={branch.image} alt="" fill priority sizes="100vw" />
        <div className="structured-hero-overlay" />
        <div className="bootstrap-container">
          <span className="bootstrap-eyebrow">Brancher / Midtjylland</span>
          <h1 className="text-balance">{branch.title}</h1>
          <p className="text-pretty">{branch.text}</p>
          <div className="bootstrap-actions">
            <Link className="bootstrap-btn bootstrap-btn-primary" href="/tilbud">Få et uforpligtende tilbud</Link>
            <Link className="bootstrap-btn bootstrap-btn-outline" href="/services">Se vores services</Link>
          </div>
        </div>
      </section>

      <section className="bootstrap-container bootstrap-section service-detail-media">
        <div>
          <span className="bootstrap-eyebrow">Løsninger til jer</span>
          <h2 className="text-balance">En plan, der passer til jeres drift.</h2>
          <p className="text-pretty">Vi gennemgår lokaler, rutiner og forventninger, før vi sammensætter den rigtige løsning. I får en fast kontaktperson og en plan, der respekterer jeres arbejdsdag.</p>
        </div>
        <div className="service-detail-media-image">
          <Image src={branch.image} alt={branch.imageAlt} fill sizes="(max-width: 800px) 100vw, 50vw" />
        </div>
      </section>

      <section className="bootstrap-section bootstrap-section-muted">
        <div className="bootstrap-container">
          <div className="bootstrap-section-heading">
            <span className="bootstrap-eyebrow">Relevante services</span>
            <h2>Det hjælper vi typisk med.</h2>
          </div>
          <div className="bootstrap-card-grid">
            {branch.services.map((service) => (
              <article className="bootstrap-card" key={service}>
                <h3>{service}</h3>
                <p>Professionel rengøring med fast plan, kontaktperson og løbende opfølgning.</p>
                <Link href="/kontakt">Tal med os</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
