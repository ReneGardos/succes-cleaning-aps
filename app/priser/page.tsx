import Link from "next/link"
import { CheckCircle2, ArrowRight, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Priser | Succes Cleaning - Erhvervsrengøring i Silkeborg",
  description: "Få et overblik over vores priser på erhvervsrengøring. Vi tilbyder konkurrencedygtige priser og skræddersyede løsninger til din virksomhed.",
}

const packages = [
  {
    name: "Basis",
    description: "Ideel til mindre kontorer og startups",
    price: "Fra 1.200",
    unit: "kr/måned",
    features: [
      "Ugentlig rengøring",
      "Støvsugning og gulvvask",
      "Tømning af affald",
      "Rengøring af toiletter",
      "Aftørring af overflader",
    ],
    highlight: false,
  },
  {
    name: "Professionel",
    description: "Vores mest populære løsning til mellemstore virksomheder",
    price: "Fra 2.800",
    unit: "kr/måned",
    features: [
      "2x ugentlig rengøring",
      "Alt fra Basis pakken",
      "Køkken og frokostområder",
      "Vinduespolering indvendig",
      "Møbel aftørring",
      "Fast rengøringsteam",
    ],
    highlight: true,
  },
  {
    name: "Premium",
    description: "Komplet løsning til større virksomheder",
    price: "Fra 5.500",
    unit: "kr/måned",
    features: [
      "Daglig rengøring",
      "Alt fra Professionel pakken",
      "Vinduespolering ind/ud",
      "Dybderengøring månedligt",
      "24/7 support",
      "Dedikeret kontaktperson",
    ],
    highlight: false,
  },
]

const additionalServices = [
  { service: "Trapperengøring", price: "Fra 400 kr/gang" },
  { service: "Vinduespolering", price: "Fra 25 kr/m²" },
  { service: "Hovedrengøring", price: "Fra 150 kr/m²" },
  { service: "Industrirengøring", price: "Tilbud efter besigtigelse" },
  { service: "Flytterengøring", price: "Fra 2.500 kr" },
  { service: "Engangsrengøring", price: "Fra 1.000 kr" },
]

export default function PricesPage() {
  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Priser
          </span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-serif font-bold text-foreground text-balance">
            Gennemsigtige priser,{" "}
            <span className="text-gold-gradient">ingen overraskelser</span>
          </h1>
          <p className="mt-6 mx-auto max-w-2xl text-muted-foreground text-lg leading-relaxed text-pretty">
            Vi tror på fair og gennemsigtige priser. Alle vores tilbud er skræddersyet til jeres behov, 
            og I betaler kun for det I har brug for.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`relative rounded-2xl p-8 ${
                  pkg.highlight
                    ? "bg-primary text-primary-foreground ring-2 ring-primary"
                    : "bg-card border border-border"
                }`}
              >
                {pkg.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-gold-dark text-white text-xs font-medium px-4 py-1.5 rounded-full">
                      Mest Populær
                    </span>
                  </div>
                )}
                <div className="text-center mb-8">
                  <h3 className={`text-xl font-semibold ${pkg.highlight ? "text-primary-foreground" : "text-foreground"}`}>
                    {pkg.name}
                  </h3>
                  <p className={`mt-2 text-sm ${pkg.highlight ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                    {pkg.description}
                  </p>
                  <div className="mt-6">
                    <span className={`text-4xl font-serif font-bold ${pkg.highlight ? "text-primary-foreground" : "text-foreground"}`}>
                      {pkg.price}
                    </span>
                    <span className={`text-sm ml-1 ${pkg.highlight ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                      {pkg.unit}
                    </span>
                  </div>
                </div>
                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <CheckCircle2 className={`h-5 w-5 flex-shrink-0 mt-0.5 ${pkg.highlight ? "text-primary-foreground" : "text-primary"}`} />
                      <span className={`text-sm ${pkg.highlight ? "text-primary-foreground/90" : "text-muted-foreground"}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  className={`w-full min-h-[48px] ${
                    pkg.highlight
                      ? "bg-white text-primary hover:bg-white/90"
                      : "bg-primary text-primary-foreground hover:bg-gold-dark"
                  }`}
                >
                  <Link href="/kontakt">
                    Få et tilbud
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Tillægsydelser
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-serif font-bold text-foreground">
              Ekstra services
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Ud over vores faste rengøringspakker tilbyder vi en række tillægsydelser, 
              som kan tilpasses jeres behov.
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              {additionalServices.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between px-6 py-5 ${
                    index !== additionalServices.length - 1 ? "border-b border-border" : ""
                  }`}
                >
                  <span className="font-medium text-foreground">{item.service}</span>
                  <span className="text-muted-foreground">{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground">
              Ofte stillede spørgsmål
            </h2>
          </div>
          <div className="space-y-6">
            {[
              {
                q: "Er der binding på jeres aftaler?",
                a: "Nej, vi har ingen bindingsperiode. I kan opsige jeres aftale med 30 dages varsel.",
              },
              {
                q: "Hvordan beregnes prisen?",
                a: "Prisen afhænger af lokalernes størrelse, rengøringsfrekvens og specifikke ønsker. Vi kommer gerne forbi til en uforpligtende besigtigelse.",
              },
              {
                q: "Medbringer I selv rengøringsmidler?",
                a: "Ja, vi medbringer alle nødvendige rengøringsmidler og udstyr. Vi bruger miljøvenlige produkter.",
              },
              {
                q: "Hvad hvis vi ikke er tilfredse?",
                a: "Jeres tilfredshed er vores prioritet. Hvis I ikke er tilfredse, kommer vi tilbage og retter op uden ekstra omkostninger.",
              },
            ].map((faq, index) => (
              <div key={index} className="bg-card rounded-xl border border-border p-6">
                <h3 className="font-semibold text-foreground mb-2">{faq.q}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
            Få et uforpligtende tilbud
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Kontakt os i dag, så kommer vi forbi og laver et tilbud, der passer præcis til jeres virksomhed.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-gold-dark min-h-[52px] px-8 text-base">
              <Link href="/kontakt">
                Kontakt os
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
