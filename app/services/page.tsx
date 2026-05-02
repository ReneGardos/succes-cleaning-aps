import Image from "next/image"
import Link from "next/link"
import { Building2, Factory, Home, Settings, CheckCircle2, ArrowRight, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Services | Succes Cleaning - Erhvervsrengøring i Silkeborg",
  description: "Professionel kontorrengøring, industri rengøring, trapperengøring og skræddersyede rengøringsløsninger i Silkeborg og omegn. Ring +45 21 12 70 55.",
}

const services = [
  {
    icon: Building2,
    title: "Kontorrengøring",
    description: "Et rent kontor er fundamentet for et sundt arbejdsmiljø. Vi sikrer, at jeres medarbejdere møder ind til rene lokaler hver dag, så de kan fokusere på det, der virkelig betyder noget.",
    image: "/images/office-cleaning.jpg",
    features: [
      "Daglig eller ugentlig rengøring efter behov",
      "Grundig støvsugning og gulvvask",
      "Rengøring af toiletter, badeværelser og køkken",
      "Vinduespolering og aftørring af glasflader",
      "Tømning af affald og papirkurve",
      "Fast rengøringsteam, der kender jeres lokaler",
    ],
  },
  {
    icon: Factory,
    title: "Industri Rengøring",
    description: "Produktionshaller og lagerfaciliteter kræver specialiseret rengøring. Vi har ekspertisen og udstyret til at håndtere selv de mest krævende industrielle miljøer.",
    image: "/images/industrial-cleaning.jpg",
    features: [
      "Rengøring af produktionshaller og værksteder",
      "Lagerrengøring og gulvbehandling",
      "Maskin- og udstyrsrengøring",
      "Overholdelse af hygiejne- og sikkerhedskrav",
      "Fleksible tidspunkter tilpasset jeres produktion",
      "Specialudstyr til store arealer",
    ],
  },
  {
    icon: Home,
    title: "Trapperengøring",
    description: "Første indtryk tæller. Vi holder jeres trappeopgange og fællesarealer præsentable, så beboere og gæster altid mødes af rene og indbydende omgivelser.",
    image: "/images/staircase-cleaning.jpg",
    features: [
      "Grundig vask af trapper og repos",
      "Aftørring af gelændere og håndlister",
      "Rengøring af vinduer i opgangen",
      "Støvsugning af måtter og tæpper",
      "Rengøring af elevatorer og fællesrum",
      "Regelmæssig service efter aftale",
    ],
  },
  {
    icon: Settings,
    title: "Skræddersyede Løsninger",
    description: "Ingen virksomhed er ens. Derfor tilbyder vi fleksible løsninger, der er tilpasset præcis jeres behov, budget og ønsker. Vi finder den rette løsning sammen.",
    image: "/images/custom-cleaning.jpg",
    features: [
      "Personlig rengøringsplan til jeres virksomhed",
      "Fleksible aftaler uden binding",
      "Specialopgaver og engangsrengøring",
      "Hovedrengøring og dybderengøring",
      "Flytterengøring for virksomheder",
      "Akut rengøring ved behov",
    ],
  },
]

export default function ServicesPage() {
  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Vores Services
          </span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-serif font-bold text-foreground text-balance">
            Professionel rengøring{" "}
            <span className="text-gold-gradient">tilpasset jer</span>
          </h1>
          <p className="mt-6 mx-auto max-w-2xl text-muted-foreground text-lg leading-relaxed text-pretty">
            Fra daglig kontorrengøring til specialiseret industri rengøring. 
            Vi leverer kvalitetsrengøring, der gør en forskel for jeres virksomhed.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-20 md:space-y-32">
            {services.map((service, index) => (
              <div
                key={index}
                className="grid md:grid-cols-2 gap-8 md:gap-16 items-center"
              >
                {/* Image */}
                <div className={`relative ${index % 2 === 1 ? "md:order-2" : ""}`}>
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  <div className="inline-flex items-center justify-center h-14 w-14 rounded-xl bg-primary/10 mb-6">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
                    {service.title}
                  </h2>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-gold-dark min-h-[48px]">
                    <Link href="/kontakt">
                      Få et tilbud
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
            Klar til at opleve forskellen?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Lad os tage en snak om, hvordan vi kan hjælpe jeres virksomhed med professionel rengøring. 
            Vi kommer gerne forbi til en uforpligtende snak.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-gold-dark min-h-[52px] px-8 text-base">
              <Link href="/kontakt">
                Kontakt os i dag
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="min-h-[52px] px-8 text-base">
              <Link href="tel:+4521127055">
                <Phone className="mr-2 h-5 w-5" />
                Ring +45 21 12 70 55
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
