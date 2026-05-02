import Image from "next/image"
import Link from "next/link"
import { Building2, Factory, Home, Settings, CheckCircle2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Services | Succes Cleaning - Professionel Erhvervsrengøring",
  description: "Vi tilbyder kontorrengøring, industri rengøring, trapperengøring og skræddersyede rengøringsløsninger i Silkeborg og omegn.",
}

const services = [
  {
    icon: Building2,
    title: "Kontorrengøring",
    description: "Professionel daglig eller ugentlig rengøring af kontorer. Vi sikrer et rent og sundt arbejdsmiljø for dine medarbejdere.",
    image: "/images/office-cleaning.jpg",
    features: [
      "Daglig eller ugentlig rengøring",
      "Støvsugning og gulvvask",
      "Rengøring af toiletter og køkken",
      "Vinduespolering",
      "Tømning af affald",
    ],
  },
  {
    icon: Factory,
    title: "Industri Rengøring",
    description: "Specialiseret rengøring af industrilokaler, produktionshaller og lagerfaciliteter med fokus på sikkerhed og hygiejne.",
    image: "/images/industrial-cleaning.jpg",
    features: [
      "Rengøring af produktionshaller",
      "Lagerfaciliteter",
      "Maskinrengøring",
      "Sikkerhedsprotokol",
      "Fleksible tidspunkter",
    ],
  },
  {
    icon: Home,
    title: "Trapperengøring",
    description: "Grundig rengøring af trappeopgange og fællesarealer. Vi holder jeres ejendom præsentabel og indbydende.",
    image: "/images/staircase-cleaning.jpg",
    features: [
      "Trappevask og mopping",
      "Gelænder aftørring",
      "Vinduer i opgangen",
      "Fællesarealer",
      "Regelmæssig service",
    ],
  },
  {
    icon: Settings,
    title: "Skræddersyede Løsninger",
    description: "Vi tilpasser vores services til jeres specifikke behov. Ingen opgave er for stor eller for lille.",
    image: "/images/custom-cleaning.jpg",
    features: [
      "Tilpasset rengøringsplan",
      "Fleksible aftaler",
      "Specialopgaver",
      "Engangsrengøring",
      "Hovedrengøring",
    ],
  },
]

export default function ServicesPage() {
  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Vores Services
          </span>
          <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-foreground">
            Professionelle{" "}
            <span className="text-gold-gradient">Rengøringsløsninger</span>
          </h1>
          <p className="mt-6 mx-auto max-w-2xl text-muted-foreground text-lg leading-relaxed">
            Vi tilbyder et bredt udvalg af professionelle rengøringsservices tilpasset erhvervslivet i Silkeborg og omegn.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={index}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div className={`relative ${index % 2 === 1 ? "md:order-2" : ""}`}>
                  <div className="aspect-[4/3] rounded-xl overflow-hidden border border-border">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  {/* Decorative element */}
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/10 rounded-xl -z-10" />
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  <div className="inline-flex items-center justify-center h-14 w-14 rounded-lg bg-primary/10 mb-6">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-4">
                    {service.title}
                  </h2>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="bg-primary text-primary-foreground hover:bg-gold-dark">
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
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-6">
            Klar til at komme i gang?
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Kontakt os i dag for et uforpligtende tilbud på rengøring til jeres virksomhed.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-gold-dark min-h-[48px] px-8">
              <Link href="/kontakt">
                Kontakt os
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="min-h-[48px] px-8">
              <Link href="tel:+4521127055">Ring +45 21 12 70 55</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
