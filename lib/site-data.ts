export const siteContact = {
  phoneDisplay: "+45 21 12 70 55",
  phoneHref: "tel:+4521127055",
  email: "info@successcleaningaps.dk",
  address: "Tingvejen 14",
  postalCode: "8600",
  city: "Silkeborg",
  region: "Hele Midtjylland",
} as const

export type ServiceStatus = "confirmed" | "pending" | "not-offered"
export type Service = { title: string; slug: string; description: string; image: string; status: ServiceStatus }

export const services: Service[] = [
  { title: "Erhvervsrengøring", slug: "erhvervsrengoering", description: "Stabil rengøring til virksomheder med tydelige aftaler og løbende opfølgning.", image: "/images/service-office-hero.png", status: "confirmed" },
  { title: "Kontorrengøring", slug: "kontorrengoering", description: "Rene kontorer og gode arbejdsdage for medarbejdere og gæster.", image: "/images/nav-services-office.png", status: "confirmed" },
  { title: "Butiksrengøring", slug: "butiksrengoring", description: "Præsentable butikker og kundeområder før, under eller efter åbningstid.", image: "/images/service-retail-hero.png", status: "confirmed" },
  { title: "Institutionsrengøring", slug: "institutionsrengoring", description: "Tilpasset rengøring til institutioner, fællesarealer og daglig drift.", image: "/images/service-institution-hero.png", status: "confirmed" },
  { title: "Industrirengøring", slug: "industrirengoering", description: "Systematisk rengøring af produktionsmiljøer, lager og industrilokaler.", image: "/images/service-industrial-hero.png", status: "confirmed" },
  { title: "Ejendomsservice", slug: "ejendomsservice", description: "Praktisk service til ejendomme, opgange og fællesarealer.", image: "/images/service-property-hero.png", status: "confirmed" },
  { title: "Trappevask", slug: "trappevask", description: "Velholdte opgange og fællesarealer med en fast, enkel plan.", image: "/images/service-staircase-hero.png", status: "confirmed" },
  { title: "Vinduespolering", slug: "vinduespolering", description: "Klarere glas og et bedre førstehåndsindtryk for kunder og medarbejdere.", image: "/images/service-window-hero.png", status: "confirmed" },
  { title: "Hovedrengøring", slug: "hovedrengoering", description: "Et grundigt løft af lokaler, overflader og kontaktpunkter.", image: "/images/service-deep-cleaning-hero.png", status: "confirmed" },
  { title: "Flytterengøring", slug: "flytterengoering", description: "Grundig rengøring ved ind- og udflytning, fra gulv til loft.", image: "/images/service-moving-hero.png", status: "confirmed" },
  { title: "Specialrengøring", slug: "specialrengoering", description: "Respektfulde løsninger til særlige og afgrænsede opgaver.", image: "/images/service-specialist-hero.png", status: "confirmed" },
  { title: "Facility service", slug: "facility-service", description: "Flere praktiske driftsopgaver samlet hos én kontaktperson.", image: "/images/service-facility-hero.png", status: "pending" },
  { title: "Gulvpleje", slug: "gulvpleje", description: "Vedligeholdelse og behandling, der hjælper gulve med at holde længere.", image: "/images/service-floor-hero.png", status: "pending" },
  { title: "Kantineservice", slug: "kantineservice", description: "Renholdelse af kantiner og fællesområder omkring måltider.", image: "/images/service-canteen-hero.png", status: "pending" },
]

export const activeServices = services.filter((service) => service.status === "confirmed")
