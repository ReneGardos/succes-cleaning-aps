import { Shield, Star, Clock, Users } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Pålidelig Service",
    description: "Vi holder altid hvad vi lover. Jeres rengøring bliver udført til tiden, hver gang.",
    number: "01",
  },
  {
    icon: Star,
    title: "Høj Kvalitet",
    description: "Vi bruger kun de bedste produkter og metoder for at sikre et perfekt resultat.",
    number: "02",
  },
  {
    icon: Clock,
    title: "Fleksible Aftaler",
    description: "Vi tilpasser os jeres tidsplan og behov. Ingen langvarige bindinger.",
    number: "03",
  },
  {
    icon: Users,
    title: "Erfaren Team",
    description: "Vores medarbejdere er erfarne, grundigt uddannede og fuldt forsikrede.",
    number: "04",
  },
]

export function WhyChooseUs() {
  return (
    <section id="hvorfor-os" className="py-20 sm:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div>
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Hvorfor Vælge Os
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight">
              Vi leverer{" "}
              <span className="text-gold-gradient">excellence</span>
              <br />
              i hver eneste opgave
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Med over 15 års erfaring i branchen har vi opbygget et ry for pålidelighed, kvalitet og kundetilfredshed. Vi behandler jeres lokaler som var de vores egne.
            </p>
            
            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-6">
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-gold-gradient">500+</div>
                <div className="mt-1 text-sm text-muted-foreground">Tilfredse Kunder</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-gold-gradient">15+</div>
                <div className="mt-1 text-sm text-muted-foreground">Års Erfaring</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-gold-gradient">98%</div>
                <div className="mt-1 text-sm text-muted-foreground">Tilfredshedsrate</div>
              </div>
            </div>
          </div>

          {/* Right Column - Features */}
          <div className="grid gap-6 sm:grid-cols-2">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="inline-flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <span className="text-4xl font-bold text-muted/30 font-serif">{feature.number}</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
