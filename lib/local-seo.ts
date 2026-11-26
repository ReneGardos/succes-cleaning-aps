import { activeServices, siteContact } from "@/lib/site-data"

export const siteUrl = "https://www.successcleaningaps.dk"

export type City = {
  slug: string
  name: string
  intro: string
  local: string
  focus: string[]
  nearby: string[]
  /** "region" pages cover a larger area and link to the towns inside it */
  kind?: "by" | "region"
  /** Town slugs covered by a region page */
  towns?: string[]
  /** Questions specific to this place (added to the generic ones) */
  faqs?: { q: string; a: string }[]
}

export const cities: City[] = [
  {
    slug: "silkeborg",
    name: "Silkeborg",
    intro: "Silkeborg er vores hjemby. Herfra planlægger vi rengøringen for kontorer, butikker, institutioner og ejendomme – og kort afstand betyder hurtig opstart og nem opfølgning.",
    local: "Fra erhvervsområderne langs motorvejen til butikkerne i midtbyen og kontorerne ved søerne kender vi de lokale forhold. Har I behov for et ekstra besøg, en hovedrengøring eller en ændring i planen, er vi aldrig langt væk.",
    focus: ["kontorrengoering", "butiksrengoring", "trappevask", "vinduespolering"],
    nearby: ["ikast", "brande", "skanderborg", "bjerringbro", "aarhus"],
    faqs: [
      { q: "Hvor hurtigt kan I starte i Silkeborg?", a: "Silkeborg er vores base, så gennemgang af lokalerne kan ofte ske hurtigt, og første rengøring planlægges efter jeres ønsker. Ring eller send en forespørgsel, så aftaler vi et tidspunkt." },
      { q: "Kan I gøre rent uden for almindelig arbejdstid i Silkeborg?", a: "Ja. Mange kontorer og butikker vælger rengøring tidligt om morgenen eller efter lukketid, så der er rent og klar, når dagen starter." },
    ],
  },
  {
    slug: "aarhus",
    name: "Aarhus",
    intro: "Aarhus er Midtjyllands største erhvervsby med mange kontorer, butikker og ejendomme. Vi leverer erhvervsrengøring i Aarhus med faste aftaler, fast kontaktperson og plan for opfølgning.",
    local: "I en travl by er timing afgørende. Vi tilpasser rengøringen til jeres åbningstider – tidligt om morgenen, efter lukketid eller i weekender – så medarbejdere, kunder og gæster møder rene lokaler uden forstyrrelser.",
    focus: ["kontorrengoering", "erhvervsrengoering", "butiksrengoring", "vinduespolering"],
    nearby: ["skanderborg", "randers", "silkeborg", "horsens"],
    faqs: [
      { q: "Kan I gøre rent i Aarhus uden for åbningstid?", a: "Ja. Vi kan planlægge rengøringen tidligt om morgenen, om aftenen eller i weekender, så den ikke forstyrrer medarbejdere og kunder." },
      { q: "Dækker I hele Aarhus-området?", a: "Vi tager imod forespørgsler fra virksomheder i Aarhus og omegn. Skriv adressen i forespørgslen, så bekræfter vi, om vi kan lave en fast aftale." },
    ],
  },
  {
    slug: "herning",
    name: "Herning",
    intro: "Herning og omegn har mange produktions-, handels- og kontorvirksomheder. Vi tilbyder erhvervsrengøring i Herning, der passer til både administrationen og driften.",
    local: "Mange virksomheder i Herning har kontor og produktion eller lager under samme tag. Vi samler opgaverne i én aftale, så kontorer, personalefaciliteter og produktionsområder følger samme kvalitetsstandard.",
    focus: ["industrirengoering", "erhvervsrengoering", "kontorrengoering", "hovedrengoering"],
    nearby: ["ikast", "brande", "holstebro", "ringkobing", "silkeborg", "viborg"],
    faqs: [
      { q: "Kan I gøre rent både kontor og produktion i Herning?", a: "Ja. Vi kan samle kontor, personalefaciliteter og produktionsområder i én aftale, så alle områder følger samme plan og opfølgning." },
      { q: "Kan I lave rengøring i skiftehold eller aften?", a: "Det kan vi aftale. Fortæl os jeres arbejdstider, så lægger vi besøgene, hvor de forstyrrer mindst." },
    ],
  },
  {
    slug: "viborg",
    name: "Viborg",
    intro: "Viborg har en stærk blanding af offentlige arbejdspladser, kontorer og handel. Vi leverer professionel rengøring i Viborg med tydelige aftaler og løbende kvalitetsopfølgning.",
    local: "Institutioner og administrative arbejdspladser stiller krav til faste rutiner og dokumenteret kvalitet. Vi lægger en plan, der tager hensyn til brugere, medarbejdere og åbningstider, og følger op efter aftale.",
    focus: ["institutionsrengoring", "kontorrengoering", "erhvervsrengoering", "trappevask"],
    nearby: ["bjerringbro", "skive", "silkeborg", "herning"],
    faqs: [
      { q: "Gør I rent for institutioner og offentlige arbejdspladser i Viborg?", a: "Vi tilbyder rengøring til institutioner og administrative arbejdspladser med faste rutiner, tydelige aftaler og opfølgning efter aftale." },
      { q: "Kan vi få en fast plan med dokumenterede opgaver?", a: "Ja. Vi beskriver, hvilke opgaver der gøres hvor og hvor ofte, så I kan følge op på aftalen." },
    ],
  },
  {
    slug: "randers",
    name: "Randers",
    intro: "I Randers hjælper vi virksomheder, butikker og ejendomme med stabil rengøring. Vi tilbyder erhvervsrengøring i Randers, der er planlagt efter jeres hverdag.",
    local: "Fra butikker i centrum til lager- og produktionsvirksomheder i byens erhvervsområder skræddersyr vi opgaven. Ejendomme og boligforeninger kan få fast trappevask og ejendomsservice med samme kontaktperson.",
    focus: ["erhvervsrengoering", "ejendomsservice", "trappevask", "industrirengoering"],
    nearby: ["bjerringbro", "aarhus", "viborg", "silkeborg"],
    faqs: [
      { q: "Tilbyder I trappevask til boligforeninger og ejendomme i Randers?", a: "Ja. Trappevask og ejendomsservice kan aftales som fast ordning, så opgangene holdes rene med samme kontaktperson." },
      { q: "Kan I gøre rent i butikker og lagre i Randers?", a: "Ja. Vi tilpasser rengøringen til lokalernes type og jeres åbningstider." },
    ],
  },
  {
    slug: "horsens",
    name: "Horsens",
    intro: "Horsens er en voksende erhvervsby med mange kontorer, butikker og lagre. Vi leverer erhvervsrengøring i Horsens med fleksible løsninger og fast kontaktperson.",
    local: "Mange virksomheder i Horsens arbejder med logistik og handel. Vi planlægger rengøringen, så den ikke forstyrrer driften – og supplerer gerne med vinduespolering og hovedrengøring efter behov.",
    focus: ["erhvervsrengoering", "industrirengoering", "vinduespolering", "flytterengoering"],
    nearby: ["skanderborg", "aarhus", "vejle", "silkeborg", "ikast"],
    faqs: [
      { q: "Kan I kombinere daglig rengøring med vinduespolering i Horsens?", a: "Ja. Daglig rengøring og vinduespolering kan samles i én aftale, så I har én kontaktperson til det hele." },
      { q: "Gør I også flytterengøring i Horsens?", a: "Ja, vi kan tilbyde flytterengøring for erhverv efter aftale. Beskriv opgaven i forespørgslen, så giver vi et tilbud." },
    ],
  },
  {
    slug: "skanderborg",
    name: "Skanderborg",
    intro: "Skanderborg ligger centralt mellem Aarhus og Horsens og har mange mindre og mellemstore virksomheder. Vi tilbyder kontor- og erhvervsrengøring i Skanderborg med personlig kontakt.",
    local: "Mindre virksomheder har ofte brug for en fleksibel aftale, der kan vokse med dem. Vi starter med en gennemgang og lægger en plan, der passer til lokalerne og budgettet.",
    focus: ["kontorrengoering", "erhvervsrengoering", "vinduespolering", "hovedrengoering"],
    nearby: ["aarhus", "horsens", "silkeborg", "randers"],
    faqs: [
      { q: "Er det for småt for jer, hvis vi er en lille virksomhed i Skanderborg?", a: "Nej. Mindre virksomheder er en vigtig del af vores kunder, og aftalen kan starte småt og justeres, efterhånden som behovet ændrer sig." },
      { q: "Hvor ofte skal der gøres rent på et lille kontor?", a: "Det afhænger af antal medarbejdere og besøg fra kunder. Mange vælger en gang om ugen eller flere gange ugentligt. Vi anbefaler en frekvens efter gennemgangen." },
    ],
  },
  {
    slug: "ikast",
    name: "Ikast",
    intro: "Ikast har mange produktions- og handelsvirksomheder tæt på Herning. Vi leverer erhvervsrengøring i Ikast med fokus på struktur og stabil kvalitet.",
    local: "Fra personalefaciliteter og omklædning til kontorer og mødelokaler: vi tilpasser rengøringen til jeres arbejdstider og sørger for, at alle områder følger samme standard.",
    focus: ["industrirengoering", "erhvervsrengoering", "kontorrengoering", "specialrengoering"],
    nearby: ["herning", "brande", "silkeborg", "holstebro", "viborg"],
    faqs: [
      { q: "Kan I gøre rent i omklædning og personalefaciliteter i Ikast?", a: "Ja. Personalefaciliteter, omklædning og køkkener kan indgå i aftalen sammen med kontorer og mødelokaler." },
      { q: "Kan I tage specialopgaver, fx grundig rengøring før en kontrol?", a: "Ja. Specialrengøring og hovedrengøring kan tilføjes som enkeltopgave eller som fast del af aftalen." },
    ],
  },
  {
    slug: "holstebro",
    name: "Holstebro",
    intro: "I Holstebro hjælper vi kontorer, butikker og erhvervsvirksomheder med professionel rengøring. Vi tilbyder erhvervsrengøring i Holstebro efter aftale.",
    local: "Vi planlægger besøgene effektivt, så I får en stabil rengøring med faste dage og tider. Behov for ekstra indsats – fx hovedrengøring eller vinduespolering – kan lægges ind i samme aftale.",
    focus: ["erhvervsrengoering", "butiksrengoring", "hovedrengoering", "vinduespolering"],
    nearby: ["herning", "struer", "lemvig", "skive", "ikast", "viborg"],
    faqs: [
      { q: "Kan hovedrengøring og vinduespolering indgå i en fast aftale i Holstebro?", a: "Ja. Ekstra opgaver kan lægges ind i samme aftale, så I får én samlet plan og én kontaktperson." },
      { q: "Hvordan får jeg et tilbud i Holstebro?", a: "Send en forespørgsel eller ring, så aftaler vi en gratis gennemgang af lokalerne og giver et fast tilbud bagefter." },
    ],
  },
  {
    slug: "skive",
    name: "Skive",
    intro: "I Skive leverer vi rengøring til virksomheder, institutioner og ejendomme. Vi tilbyder erhvervsrengøring i Skive med tydelige aftaler og fast kontakt.",
    local: "Uanset om det er et kontor, en butik eller en ejendom, starter vi med en gennemgang af lokalerne. Herefter får I et klart tilbud og en plan for rengøring og opfølgning.",
    focus: ["erhvervsrengoering", "institutionsrengoring", "ejendomsservice", "trappevask"],
    nearby: ["viborg", "holstebro", "herning", "bjerringbro"],
    faqs: [
      { q: "Gør I rent for institutioner og ejendomme i Skive?", a: "Ja. Vi tilbyder rengøring til kontorer, institutioner og ejendomme med tydelig aftale og løbende opfølgning." },
      { q: "Er der et minimum for størrelsen på opgaven?", a: "Det afhænger af opgaven. Beskriv lokalerne og ønsket frekvens i forespørgslen, så giver vi et konkret svar." },
    ],
  },
  {
    slug: "bjerringbro",
    name: "Bjerringbro",
    intro: "Bjerringbro ligger mellem Viborg, Randers og Silkeborg og har flere større produktionsvirksomheder. Vi tilbyder erhvervs- og industrirengøring i Bjerringbro.",
    local: "Produktionsvirksomheder har brug for rengøring, der respekterer sikkerhed og arbejdsgange. Vi aftaler zoner, tidspunkter og ansvar, så rengøringen passer ind i driften.",
    focus: ["industrirengoering", "erhvervsrengoering", "kontorrengoering", "hovedrengoering"],
    nearby: ["viborg", "randers", "silkeborg", "aarhus"],
    faqs: [
      { q: "Kan I gøre rent i produktionsvirksomheder i Bjerringbro?", a: "Ja. Vi aftaler zoner, tidspunkter og ansvar på forhånd, så rengøringen passer ind i arbejdsgange og sikkerhedskrav." },
      { q: "Kan I arbejde uden for produktionens spidsbelastning?", a: "Ja. Vi planlægger besøgene efter jeres drift, fx tidligt, sent eller i weekenden." },
    ],
  },
  {
    slug: "brande",
    name: "Brande",
    intro: "Brande ligger tæt på Ikast og Herning og har et erhvervsliv med både produktion, handel og håndværk. Vi tilbyder erhvervsrengøring i Brande med fast kontaktperson og en plan, der passer til jeres drift.",
    local: "Virksomheder i mindre byer har ofte brug for en fleksibel leverandør, der kommer til aftalte tider og kender lokalerne. Vi aftaler frekvens og opgaver efter en gennemgang og kan udvide aftalen med hovedrengøring eller vinduespolering, hvis behovet ændrer sig.",
    focus: ["kontorrengoering", "erhvervsrengoering", "industrirengoering", "vinduespolering"],
    nearby: ["ikast", "herning", "silkeborg", "vejle"],
    faqs: [
      { q: "Kommer I også til Brande, selvom I har base i Silkeborg?", a: "Ja. Vi tager imod forespørgsler fra virksomheder i Brande og omegn. Beskriv lokalerne og ønsket frekvens, så bekræfter vi aftalen efter en gennemgang." },
      { q: "Kan en lille virksomhed i Brande få en fast aftale?", a: "Ja. Aftalen kan starte småt, fx en gang om ugen, og justeres, når behovet ændrer sig." },
    ],
  },
  {
    slug: "ringkobing",
    name: "Ringkøbing",
    intro: "Ringkøbing er en handels- og servicby i Vestjylland med kontorer, butikker, institutioner og erhverv. Vi tilbyder erhvervsrengøring i Ringkøbing efter en gratis gennemgang og et fast tilbud.",
    local: "I Vestjylland ligger virksomhederne spredt, og ofte er der behov for en aftale, der er enkel at styre. Vi samler de ønskede opgaver i én plan med én kontaktperson, så I ikke selv skal koordinere flere leverandører.",
    focus: ["erhvervsrengoering", "kontorrengoering", "butiksrengoring", "vinduespolering"],
    nearby: ["herning", "holstebro", "struer", "skive"],
    faqs: [
      { q: "Dækker I Ringkøbing og omegn?", a: "Vi tager imod forespørgsler fra Ringkøbing og omegn. Send adressen i forespørgslen, så vender vi tilbage med en afklaring af aftalen." },
      { q: "Kan sæsonbetonede åbningstider indgå i planen?", a: "Ja. Hvis jeres behov varierer hen over året, kan frekvensen og opgaverne tilpasses i aftalen." },
    ],
  },
  {
    slug: "struer",
    name: "Struer",
    intro: "Struer ligger centralt i Vestjylland tæt på Holstebro og Lemvig. Vi tilbyder erhvervsrengøring i Struer til kontorer, butikker og virksomheder med faste aftaler og tydelig opfølgning.",
    local: "Vi starter med en gennemgang af lokalerne og beskriver, hvad der skal gøres hvor og hvor ofte. På den måde er det let at følge op på aftalen, også når flere medarbejdere deler lokalerne.",
    focus: ["erhvervsrengoering", "kontorrengoering", "hovedrengoering", "vinduespolering"],
    nearby: ["holstebro", "lemvig", "skive", "ringkobing"],
    faqs: [
      { q: "Kan I gøre rent i Struer og Holstebro i samme aftale?", a: "Har I lokaler flere steder i området, kan vi se på en samlet aftale. Skriv adresserne i forespørgslen." },
      { q: "Hvordan følger I op på kvaliteten?", a: "Jeres kontaktperson følger op efter aftale, og eventuelle ønsker til ændringer kan tilføjes løbende." },
    ],
  },
  {
    slug: "lemvig",
    name: "Lemvig",
    intro: "Lemvig er en erhvervsby ved Limfjorden og Vesterhavet med mange mindre og mellemstore virksomheder. Vi tilbyder erhvervsrengøring i Lemvig efter aftale og med fast kontaktperson.",
    local: "For virksomheder med få medarbejdere og begrænset tid til administration er enkelhed vigtig. Vi sørger for en klar plan, faste tidspunkter og en fast pris, så rengøringen kører uden, at I skal styre den dag for dag.",
    focus: ["erhvervsrengoering", "kontorrengoering", "butiksrengoring", "hovedrengoering"],
    nearby: ["struer", "holstebro", "skive", "ringkobing"],
    faqs: [
      { q: "Er afstanden et problem for en aftale i Lemvig?", a: "Vi vurderer hver forespørgsel individuelt. Beskriv opgaven og frekvensen, så giver vi et ærligt svar om, hvad vi kan tilbyde." },
      { q: "Kan vi få et engangsbesøg som hovedrengøring?", a: "Ja. Hovedrengøring kan aftales som enkeltopgave eller som fast, tilbagevendende del af aftalen." },
    ],
  },
  {
    slug: "vejle",
    name: "Vejle",
    intro: "Vejle er en stor erhvervsby i Østjylland med kontorer, handel, lager og service. Vi tilbyder erhvervsrengøring i Vejle til virksomheder, der ønsker en fast leverandør og en tydelig aftale.",
    local: "I større byer er kravene til tidspunkter og dokumentation ofte højere. Vi beskriver opgaverne i aftalen, planlægger efter jeres arbejdstider og følger op efter aftale, så I kan holde styr på kvaliteten.",
    focus: ["erhvervsrengoering", "kontorrengoering", "industrirengoering", "vinduespolering"],
    nearby: ["horsens", "brande", "skanderborg", "silkeborg"],
    faqs: [
      { q: "Kan I tilbyde rengøring til lager og logistik i Vejle?", a: "Ja. Lager, personalefaciliteter og kontorer kan indgå i samme aftale. Vi afklarer områder og tidspunkter ved gennemgangen." },
      { q: "Kan vi få et tilbud uden at forpligte os?", a: "Ja. Gennemgangen er gratis, og tilbuddet er uforpligtende." },
    ],
  },
  {
    slug: "ostjylland",
    name: "Østjylland",
    kind: "region",
    towns: ["aarhus", "randers", "horsens", "skanderborg", "vejle"],
    intro: "Success Cleaning leverer erhvervsrengøring til virksomheder i Østjylland, fra Aarhus og Randers til Skanderborg, Horsens og Vejle. Vi planlægger rengøringen fra Silkeborg og tilbyder faste aftaler med fast kontaktperson.",
    local: "Østjylland har tæt erhvervsliv med kontorer, handel, lager og service. Beskriv jeres lokaler og ønsker, så tilpasser vi frekvens, tidspunkter og opgaver og giver et fast tilbud efter en gratis gennemgang.",
    focus: ["erhvervsrengoering", "kontorrengoering", "vinduespolering", "industrirengoering"],
    nearby: ["silkeborg", "viborg", "herning"],
    faqs: [
      { q: "Hvilke byer i Østjylland dækker I?", a: "Vi tager imod forespørgsler i bl.a. Aarhus, Randers, Skanderborg, Horsens og Vejle. Ligger I et andet sted, så spørg os." },
      { q: "Er der forskel på aftalen alt efter, hvor i Østjylland vi ligger?", a: "Aftalens indhold bestemmes af lokaler og frekvens. Afstanden vurderer vi ved gennemgangen." },
    ],
  },
  {
    slug: "vestjylland",
    name: "Vestjylland",
    kind: "region",
    towns: ["herning", "ikast", "brande", "holstebro", "struer", "lemvig", "ringkobing", "skive"],
    intro: "Success Cleaning leverer erhvervsrengøring til virksomheder i Vestjylland, bl.a. i Herning, Ikast, Brande, Holstebro, Struer, Lemvig, Ringkøbing og Skive. Vi tilbyder faste aftaler med fast kontaktperson.",
    local: "Mange virksomheder i Vestjylland har både kontor, personalefaciliteter og produktion eller lager. Vi samler opgaverne i én aftale og tilpasser planen til jeres arbejdstider.",
    focus: ["erhvervsrengoering", "industrirengoering", "kontorrengoering", "hovedrengoering"],
    nearby: ["silkeborg", "viborg", "aarhus"],
    faqs: [
      { q: "Hvilke byer i Vestjylland dækker I?", a: "Vi tager imod forespørgsler i bl.a. Herning, Ikast, Brande, Holstebro, Struer, Lemvig, Ringkøbing og Skive. Spørg, hvis I ligger et andet sted." },
      { q: "Kan I lave én aftale for lokaler i flere byer?", a: "Det kan vi se på. Send adresserne i forespørgslen, så vurderer vi en samlet løsning." },
    ],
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
  areaServed: [
    ...cities.filter((city) => city.kind !== "region").map((city) => ({ "@type": "City", name: city.name })),
    { "@type": "AdministrativeArea", name: "Midtjylland" },
  ],
  hasMap: "https://www.google.com/maps?q=Tingvejen+14N,+8600+Silkeborg",
  legalName: siteContact.legalName,
  vatID: `DK${siteContact.cvr}`,
  taxID: siteContact.cvr,
  foundingDate: "2024-11-05",
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "17:00" },
  ],
  knowsLanguage: "da",
  contactPoint: [{ "@type": "ContactPoint", contactType: "customer service", telephone: siteContact.phoneHref.replace("tel:", ""), email: siteContact.email, areaServed: "DK", availableLanguage: "Danish" }],
  knowsAbout: ["Erhvervsrengøring", "Kontorrengøring", "Industrirengøring", "Lagerrengøring", "Institutionsrengøring", "Ejendomsservice", "Trappevask", "Vinduespolering", "Hovedrengøring"],
  makesOffer: activeServicesForSchema(),
}

function activeServicesForSchema() {
  return activeServices.map((service) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: service.title, url: `${siteUrl}/services/${service.slug}` },
  }))
}

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: "Success Cleaning",
  inLanguage: "da-DK",
  publisher: { "@id": `${siteUrl}/#business` },
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "Success Cleaning ApS",
  url: siteUrl,
  logo: `${siteUrl}/images/success-cleaning-logo.png`,
  telephone: siteContact.phoneHref.replace("tel:", ""),
  email: siteContact.email,
  vatID: `DK${siteContact.cvr}`,
  address: localBusinessSchema.address,
}
