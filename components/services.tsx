import { Building2, Factory, Stairs, Settings } from "lucide-react"

const services = [
  {
    icon: Building2,
    title: "Kontorrengøring",
    description: "Professionel daglig eller ugentlig rengøring af kontorer. Vi sikrer et rent og sundt arbejdsmiljø for dine medarbejdere.",
  },
  {
    icon: Factory,
    title: "Industri Rengøring",
    description: "Specialiseret rengøring af industrilokaler, produktionshaller og lagerfaciliteter med fokus på sikkerhed og hygiejne.",
  },
  {
    icon: Stairs,
    title: "Trapperengøring",
    description: "Grundig rengøring af trappeopgange og fællesarealer. Vi holder jeres ejendom præsentabel og indbydende.",
  },
  {
    icon: Settings,
    title: "Skræddersyede Løsninger",
    description: "Vi tilpasser vores services til jeres specifikke behov. Ingen opgave er for stor eller for lille.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Vores Services
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground">
            Professionelle{" "}
            <span className="text-gold-gradient">Rengøringsløsninger</span>
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-muted-foreground text-lg">
            Vi tilbyder et bredt udvalg af professionelle rengøringsservices tilpasset erhvervslivet.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-lg bg-card border border-border hover:border-primary/50 transition-all duration-300 glow-gold hover:glow-gold"
            >
              {/* Icon */}
              <div className="mb-6 inline-flex items-center justify-center h-14 w-14 rounded-lg bg-primary/10">
                <service.icon className="h-7 w-7 text-primary" />
              </div>
              
              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
              
              {/* Hover accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-b-lg" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
