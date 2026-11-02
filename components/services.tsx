import Image from "next/image"
import Link from "next/link"
import { activeServices } from "@/lib/site-data"

function ServiceCard({ service }: { service: (typeof activeServices)[number] }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg">
      <div className="relative h-48 overflow-hidden">
        <Image src={service.image} alt={`${service.title} i Midtjylland`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
      </div>
      <div className="p-6">
        <h4 className="text-xl font-semibold text-foreground">{service.title}</h4>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{service.description}</p>
        <Link href={`/services/${service.slug}`} className="mt-4 inline-flex text-sm font-semibold text-primary transition-colors hover:text-gold">
          Læs om servicen
        </Link>
      </div>
    </article>
  )
}

export function Services() {
  const coreServices = activeServices.slice(0, 6)
  const supportingServices = activeServices.slice(6)

  return (
    <section id="services" className="bg-secondary/30 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 max-w-3xl">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">Vores services</span>
          <h2 className="mt-4 text-balance font-serif text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">Rengøring, der passer til jeres drift</h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">Fra den faste kontorrutine til krævende produktionsmiljøer. Vi starter med jeres lokaler, arbejdsgange og forventninger.</p>
        </div>

        <div className="space-y-14">
          <div>
            <div className="mb-6 flex items-end justify-between gap-4 border-b border-border pb-4">
              <div><span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Kerneydelser</span><h3 className="mt-2 text-2xl font-semibold text-foreground">Den daglige drift</h3></div>
              <Link href="/services" className="hidden text-sm font-semibold text-primary hover:text-gold sm:block">Se alle services</Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{coreServices.map((service) => <ServiceCard key={service.slug} service={service} />)}</div>
          </div>
          <div>
            <div className="mb-6 border-b border-border pb-4"><span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Supplerende services</span><h3 className="mt-2 text-2xl font-semibold text-foreground">Når opgaven kræver lidt mere</h3></div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{supportingServices.map((service) => <ServiceCard key={service.slug} service={service} />)}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
