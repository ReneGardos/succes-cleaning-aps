import { CheckCircle2 } from "lucide-react"

const highlights = [
  "Grundlagt i 2009 med passion for renlighed",
  "Lokalt ejet og drevet virksomhed",
  "Miljøvenlige rengøringsprodukter",
  "Fuldt forsikret og certificeret personale",
]

export function About() {
  return (
    <section id="om-os" className="py-20 sm:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Image/Visual */}
          <div className="relative">
            <div className="aspect-square rounded-lg bg-gradient-to-br from-card to-secondary overflow-hidden border border-border">
              {/* Decorative elements */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-8xl sm:text-9xl font-serif font-bold text-gold-gradient opacity-20">
                    15+
                  </div>
                  <div className="mt-4 text-xl text-muted-foreground">
                    Års Erfaring
                  </div>
                </div>
              </div>
              
              {/* Gold accent lines */}
              <div className="absolute top-8 left-8 w-20 h-1 bg-primary/50 rounded-full" />
              <div className="absolute top-8 left-8 w-1 h-20 bg-primary/50 rounded-full" />
              <div className="absolute bottom-8 right-8 w-20 h-1 bg-primary/50 rounded-full" />
              <div className="absolute bottom-8 right-8 w-1 h-20 bg-primary/50 rounded-full" />
            </div>
          </div>

          {/* Right Column - Content */}
          <div>
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Om PrimeClean
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight">
              En historie om{" "}
              <span className="text-gold-gradient">kvalitet</span>
              {" "}og dedikation
            </h2>
            
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                PrimeClean blev grundlagt i 2009 med en simpel mission: at levere professionel erhvervsrengøring af højeste kvalitet til danske virksomheder.
              </p>
              <p>
                I dag betjener vi over 500 virksomheder på tværs af Danmark – fra små kontorer til store industrikomplekser. Vores dedikerede team af erfarne rengøringsspecialister sikrer, at hver eneste opgave udføres med omhu og præcision.
              </p>
              <p>
                Vi tror på, at et rent arbejdsmiljø er fundamentet for produktivitet og trivsel. Derfor går vi aldrig på kompromis med kvaliteten.
              </p>
            </div>
            
            {/* Highlights */}
            <ul className="mt-8 space-y-3">
              {highlights.map((highlight, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
