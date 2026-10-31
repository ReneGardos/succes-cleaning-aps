import Image from "next/image"
import Link from "next/link"
import { CheckCircle2, Users, Award, Clock, Shield, Heart, Leaf, ArrowRight, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Om Os | Succes Cleaning - Dit Lokale Rengøringsfirma i Midtjylland",
  description: "Lær Succes Cleaning at kende. Vi er et lokalt rengøringsfirma i Midtjylland med fokus på kvalitet, pålidelighed og personlig service. Ring +45 21 12 70 55.",
}

const values = [
  {
    icon: Award,
    title: "Kvalitet i fokus",
    description: "Vi går aldrig på kompromis. Hver eneste opgave udføres med omhu og præcision, fordi vi ved, at detaljerne gør forskellen.",
  },
  {
    icon: Users,
    title: "Personlig service",
    description: "Hos os er I ikke bare et nummer. Vi lærer jeres virksomhed at kende og tilpasser vores service til netop jeres behov.",
  },
  {
    icon: Clock,
    title: "Altid til tiden",
    description: "Pålidelighed er kernen i vores arbejde. I kan stole på, at vi møder til tiden, hver gang, uden undtagelser.",
  },
  {
    icon: Shield,
    title: "Tryghed og tillid",
    description: "Alle vores medarbejdere er nøje udvalgte og grundigt oplærte. I kan trygt give os nøglerne til jeres lokaler.",
  },
  {
    icon: Heart,
    title: "Passion for rent",
    description: "Vi elsker det, vi laver. Den passion kan I mærke i kvaliteten af vores arbejde og i mødet med vores medarbejdere.",
  },
  {
    icon: Leaf,
    title: "Miljøbevidst",
    description: "Vi bruger miljøvenlige rengøringsmidler og arbejder bæredygtigt, fordi vi passer på både jer og miljøet.",
  },
]

const stats = [
  { value: "500+", label: "Tilfredse kunder" },
  { value: "15+", label: "Års erfaring" },
  { value: "98%", label: "Kundetilfredshed" },
  { value: "0", label: "Binding" },
]

export default function AboutPage() {
  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Om Succes Cleaning
              </span>
              <h1 className="mt-4 text-4xl sm:text-5xl font-serif font-bold text-foreground text-balance">
                Jeres lokale{" "}
                <span className="text-gold-gradient">rengøringspartner</span>
              </h1>
              <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
                Succes Cleaning er et lokalt forankret rengøringsfirma i Midtjylland.
                Vi blev grundlagt med en simpel idé: at levere rengøring af højeste kvalitet 
                med personlig service og til fair priser.
              </p>
              <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
                I dag betjener vi hundredvis af tilfredse virksomheder i Midtjylland og omegn.
                Fra små kontorer til store produktionshaller. Vores succes bygger på dedikerede 
                medarbejdere, der tager stolhed i deres arbejde.
              </p>
              <div className="mt-8">
                <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-gold-dark min-h-[48px]">
                  <Link href="/kontakt">
                    Lad os mødes
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
                <Image
                  src="/images/hero-cleaning.jpg"
                  alt="Succes Cleaning team i arbejde"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-16 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl sm:text-5xl font-serif font-bold text-gold-gradient">
                  {stat.value}
                </div>
                <div className="mt-2 text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Vores Værdier
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-serif font-bold text-foreground">
              Det vi står for
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Vores værdier er ikke bare ord på papir. De guider os i alt, hvad vi gør, 
              og sikrer, at I altid får den bedste oplevelse.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="p-6 md:p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors"
              >
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-primary/10 mb-5">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 md:order-1">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
                <Image
                  src="/images/about-team.jpg"
                  alt="Succes Cleaning medarbejder"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="order-1 md:order-2">
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Hvorfor Vælge Os
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-serif font-bold text-foreground">
                Vi gør det nemt for jer
              </h2>
              <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
                At vælge det rette rengøringsfirma handler om mere end bare pris. 
                Det handler om at finde en partner, I kan stole på.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  "Lokalt firma med lokalt kendskab",
                  "Ingen binding - fleksible aftaler",
                  "Fast rengøringsteam til jeres lokaler",
                  "Miljøvenlige rengøringsmidler",
                  "Konkurrencedygtige og gennemsigtige priser",
                  "Hurtig responstid ved spørgsmål",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
            Skal vi tage en snak?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Vi vil meget gerne høre om jeres rengøringsbehov. Ring til os eller send en besked, 
            så vender vi tilbage hurtigst muligt.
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
