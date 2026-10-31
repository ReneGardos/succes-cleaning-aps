import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Success Cleaning har transformeret vores kontorlokaler. Medarbejderne er glade, og vi får altid positiv feedback fra besøgende. Fantastisk service!",
    author: "Maria Jensen",
    role: "Direktør, TechVentures A/S",
    initials: "MJ",
  },
  {
    quote: "Vi har brugt Success Cleaning i over 3 år nu. Deres pålidelighed og kvalitet er uovertruffen. De er altid fleksible og imødekommende.",
    author: "Anders Nielsen",
    role: "Facilities Manager, Nordic Logistics",
    initials: "AN",
  },
  {
    quote: "Som ejendomsadministrator har jeg brug for en partner jeg kan stole på. Success Cleaning leverer hver gang, og deres priser er konkurrencedygtige.",
    author: "Louise Møller",
    role: "Ejendomsadministrator, Boligselskabet Fremtid",
    initials: "LM",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 sm:py-28 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground">
            Hvad Vores{" "}
            <span className="text-gold-gradient">Kunder Siger</span>
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-muted-foreground text-lg">
            Vi er stolte af de relationer vi har opbygget med vores kunder over årene.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative p-8 rounded-lg bg-card border border-border"
            >
              {/* Quote Icon */}
              <Quote className="h-10 w-10 text-primary/20 mb-6" />
              
              {/* Quote Text */}
              <blockquote className="text-foreground leading-relaxed mb-8">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              
              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground font-semibold text-sm">
                  {testimonial.initials}
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
