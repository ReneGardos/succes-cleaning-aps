import Image from "next/image"
import Link from "next/link"
import { CheckCircle2, Users, Award, Clock, Shield, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Om Os | Succes Cleaning - Professionel Erhvervsrengøring i Silkeborg",
  description: "Lær mere om Succes Cleaning - dit lokale rengøringsfirma i Silkeborg med fokus på kvalitet, pålidelighed og kundetilfredshed.",
}

const values = [
  {
    icon: Award,
    title: "Kvalitet",
    description: "Vi går aldrig på kompromis med kvaliteten. Hver opgave udføres med præcision og omhu.",
  },
  {
    icon: Users,
    title: "Personlig Service",
    description: "Vi kender vores kunder og tilpasser vores service til jeres specifikke behov.",
  },
  {
    icon: Clock,
    title: "Pålidelighed",
    description: "Vi møder til tiden, hver gang. I kan altid stole på Succes Cleaning.",
  },
  {
    icon: Shield,
    title: "Tillid",
    description: "Vores medarbejdere er grundigt uddannede og screenet for jeres tryghed.",
  },
]

const stats = [
  { value: "500+", label: "Tilfredse Kunder" },
  { value: "15+", label: "Års Erfaring" },
  { value: "98%", label: "Kundetilfredshed" },
  { value: "24/7", label: "Support" },
]

export default function AboutPage() {
  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Om Succes Cleaning
              </span>
              <h1 className="mt-4 text-4xl sm:text-5xl font-serif font-bold text-foreground">
                Dit lokale{" "}
                <span className="text-gold-gradient">rengøringsfirma</span>
              </h1>
              <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
                Succes Cleaning blev grundlagt med en simpel mission: at levere professionel erhvervsrengøring af højeste kvalitet til danske virksomheder i Silkeborg og omegn.
              </p>
              <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
                I dag er vi stolte af at betjene hundredvis af tilfredse kunder, fra små kontorer til store industrivirksomheder. Vores succes bygger på dedikerede medarbejdere, kvalitetsbevidsthed og et stærkt fokus på kundetilfredshed.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-xl overflow-hidden border border-border">
                <Image
                  src="/images/about-team.jpg"
                  alt="Succes Cleaning team"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Stats overlay */}
              <div className="absolute -bottom-6 -left-6 bg-card rounded-lg p-4 border border-border shadow-lg">
                <div className="text-3xl font-serif font-bold text-gold-gradient">15+</div>
                <div className="text-sm text-muted-foreground">Års Erfaring</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-border">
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
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Vores Værdier
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-serif font-bold text-foreground">
              Det vi står for
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors"
              >
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 mb-4">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Hvorfor Vælge Os
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-serif font-bold text-foreground">
                Vi gør en forskel
              </h2>
              <ul className="mt-8 space-y-4">
                {[
                  "Lokalt firma med kendskab til området",
                  "Fleksible og tilpassede rengøringsplaner",
                  "Miljøvenlige rengøringsmidler",
                  "Fast team til jeres lokaler",
                  "Konkurrencedygtige priser",
                  "Ingen binding - opsig når som helst",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-border">
                <Image
                  src="/images/hero-cleaning.jpg"
                  alt="Succes Cleaning i arbejde"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-6">
            Lad os tale om jeres rengøringsbehov
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Vi kommer gerne forbi til en uforpligtende snak om, hvordan vi kan hjælpe jeres virksomhed.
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
