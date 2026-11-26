import { activeServices, siteContact } from "@/lib/site-data"

export const siteUrl = "https://www.successcleaningaps.dk"

export type City = {
  slug: string
  name: string
  intro: string
  local: string
  focus: string[]
  nearby: string[]
}

export const cities: City[] = [
  {
    slug: "silkeborg",
    name: "Silkeborg",
    intro: "Silkeborg er vores hjemby. Herfra planlægger vi rengøringen for kontorer, butikker, institutioner og ejendomme – og kort afstand betyder hurtig opstart og nem opfølgning.",
    local: "Fra erhvervsområderne langs motorvejen til butikkerne i midtbyen og kontorerne ved søerne kender vi de lokale forhold. Har I behov for et ekstra besøg, en hovedrengøring eller en ændring i planen, er vi aldrig langt væk.",
    focus: ["kontorrengoering", "butiksrengoring", "trappevask", "vinduespolering"],
    nearby: ["ikast", "skanderborg", "bjerringbro", "aarhus"],
  },
  {
    slug: "aarhus",
    name: "Aarhus",
    intro: "Aarhus er Midtjyllands største erhvervsby med mange kontorer, butikker og ejendomme. Vi leverer erhvervsrengøring i Aarhus med faste aftaler, fast kontaktperson og plan for opfølgning.",
    local: "I en travl by er timing afgørende. Vi tilpasser rengøringen til jeres åbningstider – tidligt om morgenen, efter lukketid eller i weekender – så medarbejdere, kunder og gæster møder rene lokaler uden forstyrrelser.",
    focus: ["kontorrengoering", "erhvervsrengoering", "butiksrengoring", "vinduespolering"],
    nearby: ["skanderborg", "randers", "silkeborg", "horsens"],
  },
  {
    slug: "herning",
    name: "Herning",
    intro: "Herning og omegn har mange produktions-, handels- og kontorvirksomheder. Vi tilbyder erhvervsrengøring i Herning, der passer til både administrationen og driften.",
    local: "Mange virksomheder i Herning har kontor og produktion eller lager under samme tag. Vi samler opgaverne i én aftale, så kontorer, personalefaciliteter og produktionsområder følger samme kvalitetsstandard.",
    focus: ["industrirengoering", "erhvervsrengoering", "kontorrengoering", "hovedrengoering"],
    nearby: ["ikast", "holstebro", "silkeborg", "viborg"],
  },
  {
    slug: "viborg",
    name: "Viborg",
    intro: "Viborg har en stærk blanding af offentlige arbejdspladser, kontorer og handel. Vi leverer professionel rengøring i Viborg med tydelige aftaler og løbende kvalitetsopfølgning.",
    local: "Institutioner og administrative arbejdspladser stiller krav til faste rutiner og dokumenteret kvalitet. Vi lægger en plan, der tager hensyn til brugere, medarbejdere og åbningstider, og følger op efter aftale.",
    focus: ["institutionsrengoring", "kontorrengoering", "erhvervsrengoering", "trappevask"],
    nearby: ["bjerringbro", "skive", "silkeborg", "herning"],
  },
  {
    slug: "randers",
    name: "Randers",
    intro: "I Randers hjælper vi virksomheder, butikker og ejendomme med stabil rengøring. Vi tilbyder erhvervsrengøring i Randers, der er planlagt efter jeres hverdag.",
    local: "Fra butikker i centrum til lager- og produktionsvirksomheder i byens erhvervsområder skræddersyr vi opgaven. Ejendomme og boligforeninger kan få fast trappevask og ejendomsservice med samme kontaktperson.",
    focus: ["erhvervsrengoering", "ejendomsservice", "trappevask", "industrirengoering"],
    nearby: ["bjerringbro", "aarhus", "viborg", "silkeborg"],
  },
  {
    slug: "horsens",
    name: "Horsens",
    intro: "Horsens er en voksende erhvervsby med mange kontorer, butikker og lagre. Vi leverer erhvervsrengøring i Horsens med fleksible løsninger og fast kontaktperson.",
    local: "Mange virksomheder i Horsens arbejder med logistik og handel. Vi planlægger rengøringen, så den ikke forstyrrer driften – og supplerer gerne med vinduespolering og hovedrengøring efter behov.",
    focus: ["erhvervsrengoering", "industrirengoering", "vinduespolering", "flytterengoering"],
    nearby: ["skanderborg", "aarhus", "silkeborg", "ikast"],
  },
  {
    slug: "skanderborg",
    name: "Skanderborg",
    intro: "Skanderborg ligger centralt mellem Aarhus og Horsens og har mange mindre og mellemstore virksomheder. Vi tilbyder kontor- og erhvervsrengøring i Skanderborg med personlig kontakt.",
    local: "Mindre virksomheder har ofte brug for en fleksibel aftale, der kan vokse med dem. Vi starter med en gennemgang og lægger en plan, der passer til lokalerne og budgettet.",
    focus: ["kontorrengoering", "erhvervsrengoering", "vinduespolering", "hovedrengoering"],
    nearby: ["aarhus", "horsens", "silkeborg", "randers"],
  },
  {
    slug: "ikast",
    name: "Ikast",
    intro: "Ikast har mange produktions- og handelsvirksomheder tæt på Herning. Vi leverer erhvervsrengøring i Ikast med fokus på struktur og stabil kvalitet.",
    local: "Fra personalefaciliteter og omklædning til kontorer og mødelokaler: vi tilpasser rengøringen til jeres arbejdstider og sørger for, at alle områder følger samme standard.",
    focus: ["industrirengoering", "erhvervsrengoering", "kontorrengoering", "specialrengoering"],
    nearby: ["herning", "silkeborg", "holstebro", "viborg"],
  },
  {
    slug: "holstebro",
    name: "Holstebro",
    intro: "I Holstebro hjælper vi kontorer, butikker og erhvervsvirksomheder med professionel rengøring. Vi tilbyder erhvervsrengøring i Holstebro efter aftale.",
    local: "Vi planlægger besøgene effektivt, så I får en stabil rengøring med faste dage og tider. Behov for ekstra indsats – fx hovedrengøring eller vinduespolering – kan lægges ind i samme aftale.",
    focus: ["erhvervsrengoering", "butiksrengoring", "hovedrengoering", "vinduespolering"],
    nearby: ["herning", "skive", "ikast", "viborg"],
  },
  {
    slug: "skive",
    name: "Skive",
    intro: "I Skive leverer vi rengøring til virksomheder, institutioner og ejendomme. Vi tilbyder erhvervsrengøring i Skive med tydelige aftaler og fast kontakt.",
    local: "Uanset om det er et kontor, en butik eller en ejendom, starter vi med en gennemgang af lokalerne. Herefter får I et klart tilbud og en plan for rengøring og opfølgning.",
    focus: ["erhvervsrengoering", "institutionsrengoring", "ejendomsservice", "trappevask"],
    nearby: ["viborg", "holstebro", "herning", "bjerringbro"],
  },
  {
    slug: "bjerringbro",
    name: "Bjerringbro",
    intro: "Bjerringbro ligger mellem Viborg, Randers og Silkeborg og har flere større produktionsvirksomheder. Vi tilbyder erhvervs- og industrirengøring i Bjerringbro.",
    local: "Produktionsvirksomheder har brug for rengøring, der respekterer sikkerhed og arbejdsgange. Vi aftaler zoner, tidspunkter og ansvar, så rengøringen passer ind i driften.",
    focus: ["industrirengoering", "erhvervsrengoering", "kontorrengoering", "hovedrengoering"],
    nearby: ["viborg", "randers", "silkeborg", "aarhus"],
  },
]

export const cityBySlug = (slug: string) => cities.find((city) => city.slug === slug)

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#business`,
  name: "Success Cleaning ApS",
  description: "Professionel erhvervsrengøring, kontorrengøring, industrirengøring og ejendomsservice i Midtjylland.",
  url: siteUrl,
  image: `${siteUrl}/images/hero-team-blue.png`,
  logo: `${siteUrl}/images/success-cleaning-logo.png`,
  telephone: siteContact.phoneHref.replace("tel:", ""),
  email: siteContact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteContact.address,
    postalCode: siteContact.postalCode,
    addressLocality: siteContact.city,
    addressRegion: "Region Midtjylland",
    addressCountry: "DK",
  },
  areaServed: cities.map((city) => ({ "@type": "City", name: city.name })),
  hasMap: "https://www.google.com/maps?q=Tingvejen+14N,+8600+Silkeborg",
  legalName: siteContact.legalName,
  vatID: `DK${siteContact.cvr}`,
  taxID: siteContact.cvr,
  foundingDate: "2024-11-05",
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "17:00" },
  ],
  knowsLanguage: "da",
  makesOffer: activeServicesForSchema(),
}

function activeServicesForSchema() {
  return activeServices.map((service) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: service.title, url: `${siteUrl}/services/${service.slug}` },
  }))
}
