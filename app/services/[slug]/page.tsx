import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { RichServicePage } from "@/components/rich-service-page"
import { getServiceContent, serviceAliases, serviceContent } from "@/lib/service-content"

const services = {
  erhvervsrengoering: { title: "Erhvervsrengøring", intro: "Professionel rengøring til virksomheder, der har brug for stabil drift, synlig kvalitet og én ansvarlig partner.", includes: ["Daglig eller periodisk rengøring", "Fast kontaktperson og kvalitetstjek", "Fleksible tider før, under eller efter arbejdstid"] },
  erhvervsrengoring: { title: "Erhvervsrengøring", intro: "Professionel rengøring til virksomheder, der har brug for stabil drift, synlig kvalitet og én ansvarlig partner.", includes: ["Daglig eller periodisk rengøring", "Fast kontaktperson og kvalitetstjek", "Fleksible tider før, under eller efter arbejdstid"] },
  kontorrengoring: { title: "Kontorrengøring", intro: "Rene, indbydende kontorer, der giver medarbejdere og gæster gode rammer hver dag.", includes: ["Arbejdspladser og møderum", "Køkken og sanitære områder", "Planer tilpasset åbningstider"] },
  butiksrengoring: { title: "Butiksrengøring", intro: "Rene butikker og detailmiljøer, der giver kunderne et bedre førstehåndsindtryk.", includes: ["Salgsgulve og indgangspartier", "Kontaktpunkter og inventar", "Rengøring før eller efter åbningstid"] },
  "dodsbo-rengoring": { title: "Rengøring af dødsbo", intro: "Respektfuld og grundig hjælp, når et dødsbo skal tømmes og gøres klar.", includes: ["Sortering og grundig rengøring", "Køkken, bad og gulve", "Diskret planlægning og dialog"] },
  dodsborengoring: { title: "Rengøring af dødsbo", intro: "Respektfuld og grundig hjælp, når et dødsbo skal tømmes og gøres klar.", includes: ["Sortering og grundig rengøring", "Køkken, bad og gulve", "Diskret planlægning og dialog"] },
  institutionsrengoring: { title: "Institutionsrengøring", intro: "Grundig og tryg rengøring til institutioner, hvor børn, borgere og medarbejdere skal have gode rammer.", includes: ["Fællesarealer og aktivitetsrum", "Sanitære områder og kontaktpunkter", "Planer omkring institutionens rytme"] },
  grundrengoring: { title: "Grundrengøring", intro: "En grundig rengøring, når lokalerne skal have et ekstra løft fra gulv til loft.", includes: ["Detaljeret overfladerengøring", "Køkken og sanitære områder", "Gulve, kanter og kontaktpunkter"] },
  kantineservice: { title: "Kantineservice", intro: "Rene kantiner og fællesarealer, der fungerer for både medarbejdere og gæster.", includes: ["Kantine og køkkenområder", "Borde, kontaktpunkter og gulve", "Faste rutiner omkring måltider"] },
  "grundig-rengoering": { title: "Grundig rengøring", intro: "En ekstra grundig rengøring, når lokalerne skal have et synligt løft.", includes: ["Detaljeret overfladerengøring", "Køkken og sanitære områder", "Planlagt efter jeres drift"] },
  kontorrengoering: { title: "Kontorrengøring", intro: "Rene, indbydende kontorer, der giver medarbejdere og gæster gode rammer hver dag.", includes: ["Arbejdspladser, møderum og fællesarealer", "Køkken, kantine og sanitære områder", "Planer tilpasset jeres åbningstider"] },
  industrirengoering: { title: "Industrirengøring", intro: "Systematisk rengøring af produktion, lager og personalefaciliteter med respekt for sikkerhed og drift.", includes: ["Produktions- og lagerområder", "Omklædning, pauserum og sanitære områder", "Koordinering omkring produktion og adgang"] },
  ejendomsservice: { title: "Ejendomsservice", intro: "En samlet løsning til ejendomme, boligforeninger og udlejere i hele Midtjylland.", includes: ["Trappevask og fællesarealer", "Tilsyn, affald og praktisk drift", "Faste planer og dokumenteret opfølgning"] },
  trappevask: { title: "Trappevask", intro: "Velholdte opgange og fællesarealer med en fast plan, der fungerer for beboere og drift.", includes: ["Trapper, repos og indgangspartier", "Paneler, gelændere og kontaktpunkter", "Løbende kvalitetstjek"] },
  vinduespolering: { title: "Vinduespolering", intro: "Klarere glas og et bedre førstehåndsindtryk for kontorer, butikker og ejendomme.", includes: ["Indvendig og udvendig vinduespolering", "Glaspartier og indgangspartier", "Aftaler efter frekvens og sæson"] },
  hovedrengoering: { title: "Hovedrengøring", intro: "Grundig rengøring, når lokalerne skal have et ekstra løft før eller efter en travl periode.", includes: ["Detaljeret rengøring af overflader", "Køkken, sanitære områder og fællesarealer", "Planlagt efter jeres drift"] },
  flytterengoering: { title: "Flytterengøring", intro: "En præsentabel aflevering eller overtagelse med grundig rengøring fra gulv til loft.", includes: ["Køkken, skabe og hårde overflader", "Sanitære områder og gulve", "Fleksibel koordinering med flyttedato"] },
  byggerengoering: { title: "Byggerengøring", intro: "Rengøring efter håndværkere og renovering, så projektet kan afleveres rent og klar til brug.", includes: ["Grov- og finrengøring", "Fjernelse af byggestøv og rester", "Koordinering med byggeplanen"] },
  "facility-service": { title: "Facility Service", intro: "Én partner til flere af de daglige driftsopgaver, så jeres arbejdsplads fungerer bedre.", includes: ["Rengøring og koordinering", "Forbrugsvarer og hygiejne", "Skalerbare løsninger efter behov"] },
  gulvpleje: { title: "Gulvpleje", intro: "Rene og velholdte gulve, der holder længere og giver et professionelt indtryk.", includes: ["Grundrengøring og behandling", "Daglig vedligeholdelse", "Rådgivning om materialer og frekvens"] },
  hygiejneservice: { title: "Sanitets- og hygiejneservice", intro: "Hygiejniske sanitære områder med faste rutiner og de rigtige forbrugsvarer.", includes: ["Sanitære områder og kontaktpunkter", "Opfyldning af forbrugsvarer", "Periodiske hygiejnetjek"] },
  desinfektion: { title: "Desinfektion og hygiejnerengøring", intro: "Grundig rengøring af kontaktpunkter og områder, hvor hygiejnekrav og tryghed er afgørende.", includes: ["Kontaktpunkter og højberøringsflader", "Planlagte hygiejnerutiner", "Metoder tilpasset lokaler og materialer"] },
  forbrugsvarer: { title: "Forbrugsvarer og toiletservice", intro: "Stabil levering og opfyldning af de forbrugsvarer, der får hverdagen til at fungere.", includes: ["Toiletpapir, håndsæbe og papirvarer", "Fast opfyldning og lagerstyring", "Rådgivning om forbrug og kvalitet"] },
  affaldsservice: { title: "Affalds- og miljøservice", intro: "Struktureret håndtering af affald, sortering og daglige miljøopgaver i jeres ejendom eller virksomhed.", includes: ["Affaldsområder og sortering", "Tømning og renholdelse", "Planer efter bygningens drift"] },
  "periodisk-rengoering": { title: "Periodisk rengøring", intro: "Ekstra rengøring efter en fast plan, når daglig drift kræver mere end det sædvanlige.", includes: ["Sæson- og dybderengøring", "Områder med høj belastning", "Planlagt uden at forstyrre driften"] },
  specialrengoering: { title: "Specialrengøring", intro: "Skræddersyede rengøringsopgaver til lokaler, materialer og situationer, der kræver ekstra omtanke.", includes: ["Individuel vurdering af opgaven", "Rigtige metoder og materialer", "Tydelig plan og forventningsafstemning"] },
} as const

const serviceHeroImages: Record<string, string> = { industrirengoering: "/images/svc-industrial.png", industrirengoring: "/images/svc-industrial.png", ejendomsservice: "/images/svc-property.png", trappevask: "/images/svc-staircase.png", vinduespolering: "/images/svc-window.png", gulvpleje: "/images/service-floor-hero.png", flytterengoering: "/images/svc-moving.png", hovedrengoering: "/images/svc-deep-cleaning.png", grundrengoering: "/images/svc-deep-cleaning.png", kontorrengoring: "/images/svc-office.png", erhvervsrengoring: "/images/svc-office.png", erhvervsrengoering: "/images/svc-office.png", butiksrengoring: "/images/svc-retail.png", institutionsrengoring: "/images/svc-institution.png", specialrengoering: "/images/svc-specialist.png", kantineservice: "/images/service-canteen-hero.png", default: "/images/svc-specialist.png" }
const serviceGuidance: Record<string, { heading: string; text: string; frequency: string; premises: string }> = { erhvervsrengoering: { heading: "Rengøring, der følger virksomhedens rytme.", text: "Vi planlægger rengøringen omkring jeres arbejdsdag, adgangsforhold og de områder, der skal fungere fra morgenstunden.", frequency: "Typisk dagligt eller flere faste dage om ugen.", premises: "Kontorer, erhvervsejendomme og fællesarealer." }, industrirengoering: { heading: "Rengøring med respekt for produktionen.", text: "Vi arbejder systematisk omkring produktion, lager og personalefaciliteter uden at skabe unødige afbrydelser i driften.", frequency: "Efter produktionsplanen, ofte dagligt eller periodisk.", premises: "Produktionshaller, lager, omklædning og pauserum." }, vinduespolering: { heading: "Klarere glas og et bedre førstehåndsindtryk.", text: "Vi tilpasser metode og frekvens til glaspartier, adgang og sæson, så vinduer og indgangspartier fremstår rene.", frequency: "Efter aftalt interval, ofte månedligt eller sæsonbaseret.", premises: "Kontorer, butikker, glaspartier og ejendomme." } }

export function generateStaticParams() {
  const slugs = new Set([...Object.keys(services), ...Object.keys(serviceContent), ...Object.keys(serviceAliases)])
  return [...slugs].map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const rich = getServiceContent(slug)
  if (rich) {
    return {
      title: { absolute: rich.seoTitle },
      description: rich.metaDescription,
      alternates: { canonical: `/services/${rich.slug}` },
      openGraph: { title: rich.seoTitle, description: rich.metaDescription, images: [rich.image] },
    }
  }
  const service = services[slug as keyof typeof services]
  return service
    ? {
        title: `${service.title} | Success Cleaning`,
        description: `${service.intro} Success Cleaning leverer professionelle rengøringsløsninger i hele Midtjylland.`,
        alternates: { canonical: `/services/${slug}` },
      }
    : {}
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const rich = getServiceContent(slug)
  if (rich) return <RichServicePage service={rich} />
  const service = services[slug as keyof typeof services]
  if (!service) notFound()
  return <main className="bootstrap-page"><section className="bootstrap-hero structured-hero"><Image className="structured-hero-image" src={serviceHeroImages[slug] || serviceHeroImages.default} alt="" fill priority sizes="100vw" /><div className="structured-hero-overlay" /><div className="bootstrap-container"><nav className="bootstrap-breadcrumb" aria-label="Brødkrummer"><Link href="/">Forside</Link><span>/</span><Link href="/services">Services</Link><span>/</span><span>{service.title}</span></nav><span className="bootstrap-eyebrow">Services / Midtjylland</span><h1>Professionel {service.title.toLowerCase()} til erhverv.</h1><p>{service.intro}</p><div className="bootstrap-actions"><Link className="bootstrap-btn bootstrap-btn-primary" href="/kontakt">Få en uforpligtende vurdering</Link><Link className="bootstrap-btn bootstrap-btn-outline" href="/services">Alle services</Link></div></div></section><section className="bootstrap-container bootstrap-section service-detail-media"><div><span className="bootstrap-eyebrow">Professionel udførelse</span><h2>{serviceGuidance[slug]?.heading || "Rene rammer, der passer til jeres hverdag."}</h2><p>{serviceGuidance[slug]?.text || "Vi tilpasser løsningen til jeres lokaler, rytme og de mennesker, der bruger dem."}</p><p className="service-detail-meta"><strong>Typisk frekvens:</strong> {serviceGuidance[slug]?.frequency || "Efter jeres drift og behov."}<br /><strong>Relevante lokaler:</strong> {serviceGuidance[slug]?.premises || "Virksomheder, ejendomme og institutioner."}</p></div><div className="service-detail-media-image"><Image src={serviceHeroImages[slug] || serviceHeroImages.default} alt={`${service.title} i praksis`} fill sizes="(max-width: 800px) 100vw, 50vw" /></div></section><section className="bootstrap-container bootstrap-section"><div className="bootstrap-section-heading"><span className="bootstrap-eyebrow">Det får I</span><h2>En løsning, der passer til jeres drift.</h2><p>Vi starter med en gennemgang af lokaler, arbejdsgange og forventninger. Derefter sammensætter vi frekvens, kvalitet og opfølgning efter jeres behov.</p></div><div className="bootstrap-card-grid">{service.includes.map((item, index) => <article className="bootstrap-card" key={item}><span className="bootstrap-card-number">0{index + 1}</span><h3>{item}</h3><p>Indgår som en del af den aftalte plan og følges op af en fast kontaktperson.</p></article>)}</div></section><section className="bootstrap-container bootstrap-section"><div className="bootstrap-section-heading"><span className="bootstrap-eyebrow">Spørgsmål og svar</span><h2>Det spørger kunder ofte om.</h2></div><div className="service-faq"><details><summary>Kan I tilpasse frekvensen?</summary><p>Ja. Vi planlægger frekvens og tidspunkt efter jeres lokaler, belastning og drift.</p></details><details><summary>Får vi en fast kontaktperson?</summary><p>Vi aftaler en tydelig kontaktvej, så det er nemt at følge op og justere samarbejdet.</p></details><details><summary>Hvordan starter et samarbejde?</summary><p>Vi tager en kort dialog, gennemgår opgaven og sender et konkret oplæg.</p></details></div></section><section className="bootstrap-section bootstrap-section-muted"><div className="bootstrap-container"><div className="bootstrap-section-heading"><span className="bootstrap-eyebrow">Sådan arbejder vi</span><h2>Overskueligt fra første kontakt.</h2></div><div className="bootstrap-card-grid"><article className="bootstrap-card"><span className="bootstrap-card-number">01</span><h3>Gennemgang</h3><p>Vi ser på lokaler, adgang, materialer, tider og de områder, der betyder mest for jer.</p></article><article className="bootstrap-card"><span className="bootstrap-card-number">02</span><h3>Plan</h3><p>I får en tydelig plan med frekvens, ansvar og forventet kvalitetsniveau.</p></article><article className="bootstrap-card"><span className="bootstrap-card-number">03</span><h3>Opfølgning</h3><p>Vi holder dialogen åben og justerer, når jeres drift eller behov ændrer sig.</p></article></div></div></section></main>
}
