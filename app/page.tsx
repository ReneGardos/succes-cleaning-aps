import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, ChevronRight, Factory, ShieldCheck } from "lucide-react"

const pillars = [
  ["01", "Stabil drift", "En fast partner, tydelig plan og en løsning der fungerer hver dag."],
  ["02", "Kvalitetskontrol", "Planlægning, udførelse, opfølgning. Vi tager ansvar for resultatet."],
  ["03", "Fleksibel kapacitet", "Fra kontoret til produktionen — vi skalerer efter jeres virkelighed."],
]
const services = [
  ["Erhverv", "Kontor- og erhvervsrengøring", "/images/office-cleaning.jpg", "Daglig, ugentlig og periodisk rengøring til professionelle miljøer."],
  ["Industri", "Industri & produktion", "/images/industrial-cleaning.jpg", "Specialiseret rengøring af haller, lager, maskiner og produktionsområder."],
  ["Ejendom", "Ejendomsservice", "/images/staircase-cleaning.jpg", "Trappevask, fællesarealer, affald og løbende vedligeholdelse."],
]

export default function Home() {
  return <main className="min-h-screen bg-background">
    <section className="relative min-h-[90vh] overflow-hidden">
      <Image src="/images/hero-cleaning.jpg" alt="Professionel rengøring i et moderne erhvervsmiljø" fill priority className="object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_28%,rgba(212,175,55,.11),transparent_30%)]" />
      <div className="relative mx-auto flex min-h-[90vh] max-w-7xl items-end px-6 pb-20 pt-32 lg:px-8 lg:pb-28">
        <div className="max-w-3xl">
          <div className="mb-7 flex items-center gap-4 text-xs uppercase tracking-[.28em] text-gold-light"><span className="gold-line w-12" /> Premium facility services</div>
          <h1 className="max-w-3xl text-5xl leading-[1.04] tracking-tight text-white sm:text-7xl lg:text-8xl">Professionel rengøring <span className="text-gold-gradient">på et højere niveau.</span></h1>
          <p className="mt-8 max-w-xl text-base leading-8 text-white/70 sm:text-lg">Vi leverer rengøring og facility services, der gør hverdagen lettere for virksomheder. Rene rammer. Stabil drift.</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row"><Link href="/kontakt" className="gold-button inline-flex h-14 items-center justify-center gap-3 px-8 text-sm font-semibold uppercase tracking-widest">Få et tilbud <ArrowRight className="size-4" /></Link><Link href="/services" className="inline-flex h-14 items-center justify-center gap-3 border border-[#D4AF37]/50 bg-black/40 px-8 text-sm font-semibold uppercase tracking-widest text-white transition hover:border-[#F7E7A8]">Se vores services <ChevronRight className="size-4 text-gold" /></Link></div>
        </div>
      </div>
    </section>
    <section className="border-y border-border bg-[#0a0a0a]"><div className="mx-auto grid max-w-7xl md:grid-cols-3">{pillars.map(([num,title,desc]) => <div key={num} className="border-b border-border px-6 py-8 last:border-0 md:border-b-0 md:border-r md:last:border-0 lg:px-10"><span className="text-gold-gradient font-serif text-3xl">{num}</span><h2 className="mt-5 text-2xl text-white">{title}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{desc}</p></div>)}</div></section>
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-36"><div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><div><div className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[.25em] text-gold-light"><span className="gold-line w-10" /> Vores løsninger</div><h2 className="max-w-2xl text-4xl leading-tight text-white sm:text-6xl">Én partner. <span className="text-gold-gradient">Flere løsninger.</span></h2></div><Link href="/services" className="group inline-flex items-center gap-3 text-sm uppercase tracking-widest text-gold-light">Se alle services <ArrowRight className="size-4 transition group-hover:translate-x-1" /></Link></div><div className="mobile-scroll mt-14 grid gap-5 md:grid-cols-3">{services.map(([label,title,image,desc]) => <Link href="/services" key={title} className="editorial-card group relative min-h-[430px] overflow-hidden"><Image src={image} alt={title} fill className="object-cover transition duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" /><div className="absolute inset-x-0 bottom-0 p-7"><span className="text-xs uppercase tracking-[.22em] text-gold-light">{label}</span><h3 className="mt-3 text-3xl text-white">{title}</h3><p className="mt-3 text-sm leading-6 text-white/65">{desc}</p><span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gold-light">Udforsk <ArrowRight className="size-3" /></span></div></Link>)}</div></section>
    <section className="bg-[#101010] py-24 lg:py-32"><div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-8"><div><div className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[.25em] text-gold-light"><span className="gold-line w-10" /> Kontrol & kvalitet</div><h2 className="text-4xl text-white sm:text-6xl">Vi følger op på <span className="text-gold-gradient">kvaliteten.</span></h2><p className="mt-7 max-w-md leading-8 text-muted-foreground">En professionel leverance er mere end synligt rene flader. Det er planlægning, kommunikation og konsekvent opfølgning.</p><Link href="/om-os" className="mt-9 inline-flex items-center gap-3 text-sm uppercase tracking-widest text-gold-light">Mød os <ArrowRight className="size-4" /></Link></div><div className="grid gap-0 border-l border-border">{["Planlægning", "Udførelse", "Inspektion", "Opfølgning"].map((item,index) => <div key={item} className="group flex items-center gap-6 border-b border-border px-6 py-7 last:border-0"><span className="text-gold-gradient font-serif text-3xl">0{index+1}</span><div><h3 className="text-xl text-white">{item}</h3><p className="mt-1 text-sm text-muted-foreground">Tydelige standarder og ansvar hele vejen.</p></div><Check className="ml-auto size-5 text-gold opacity-70" /></div>)}</div></div></section>
    <section id="kontakt" className="relative overflow-hidden px-6 py-24 text-center lg:py-32"><div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,.1),transparent_42%)]" /><div className="relative mx-auto max-w-3xl"><Factory className="mx-auto mb-7 size-8 text-gold" /><h2 className="text-4xl text-white sm:text-6xl">Skal vi tage ansvar for jeres rengøring?</h2><p className="mx-auto mt-6 max-w-xl leading-8 text-muted-foreground">Fortæl os om jeres lokation, behov og frekvens. Vi vender tilbage med en løsning, der passer til jeres drift.</p><Link href="/kontakt" className="gold-button mt-9 inline-flex h-14 items-center gap-3 px-9 text-sm font-semibold uppercase tracking-widest">Få et tilbud <ArrowRight className="size-4" /></Link></div></section>
  </main>
}

export const metadata = { title: "Succes Cleaning APS | Professionel erhvervsrengøring", description: "Professionel erhvervsrengøring og facility services for virksomheder." }
