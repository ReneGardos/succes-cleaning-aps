import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Check, ChevronRight } from "lucide-react"
import GoldButton from "@/components/gold-button"

const services = [
  ["01", "Erhvervsrengøring", "/images/office-cleaning.jpg", "Rene, rolige rammer for mennesker og fokus.", "/services/erhvervsrengoering"],
  ["02", "Industrirengøring", "/images/industrial-cleaning.jpg", "Struktur og sikkerhed i produktion, lager og drift.", "/services/industrirengoering"],
  ["03", "Ejendomsservice", "/images/staircase-cleaning.jpg", "En synlig og stabil partner for jeres ejendom.", "/services/ejendomsservice"],
  ["04", "Vinduespolering", "/images/custom-cleaning.jpg", "Klarhed i alle flader, planlagt efter jeres drift.", "/services/vinduespolering"],
  ["05", "Byggerengøring", "/images/team-cleaning.jpg", "Fra første støv til den sidste aflevering.", "/services/byggerengoering"],
  ["06", "Gulvpleje", "/images/hero-cleaning.jpg", "Vedligeholdelse der beskytter jeres investering.", "/services/gulvpleje"],
]

const proof = [
  ["01", "Planlægning", "En tydelig plan for hver lokation, vagt og opgave."],
  ["02", "Udførelse", "Faste standarder og medarbejdere, der tager ansvar."],
  ["03", "Opfølgning", "Kvalitet bliver fulgt op — ikke bare lovet."],
]

export default function Home() {
  return <main>
    <section className="home-hero">
      <div className="home-hero-image"><Image src="/images/hero-cleaning.jpg" alt="Professionel rengøring i et moderne dansk erhvervsmiljø" fill priority className="object-cover" /><div className="hero-image-wash" /></div>
      <div className="relative z-10 mx-auto flex min-h-[720px] max-w-7xl items-end px-6 pb-14 pt-32 lg:px-8 lg:pb-20">
        <div className="hero-copy max-w-2xl"><div className="eyebrow mb-7 text-[#f1d98a]"><span className="gold-line w-12" /> Success Cleaning ApS</div><h1 className="max-w-3xl text-5xl leading-[.98] tracking-[-.045em] text-white sm:text-7xl lg:text-[6.5rem]">Rene rammer.<br /><span className="text-gold-gradient">Stabil drift.</span></h1><p className="mt-8 max-w-xl text-base leading-8 text-white/80 sm:text-lg">Professionel erhvervsrengøring og facility services til virksomheder, der forventer kvalitet, fleksibilitet og ordentlig service.</p><div className="mt-10 flex flex-col gap-3 sm:flex-row"><GoldButton href="/kontakt" className="h-14 px-8">Få et tilbud</GoldButton><Link href="/services" className="inline-flex h-14 items-center justify-center gap-3 border border-white/60 bg-[#191816]/55 px-8 text-sm font-semibold uppercase tracking-widest text-white backdrop-blur-sm transition hover:border-[#f1d98a] hover:bg-[#191816]/80">Se services <ChevronRight className="size-4 text-[#f1d98a]" /></Link></div></div>
      </div>
      <div className="hero-location">Silkeborg & omegn <span className="text-gold">•</span> Erhverv siden 2018</div>
    </section>

    <section className="border-b border-border bg-white"><div className="mx-auto grid max-w-7xl md:grid-cols-3">{proof.map(([num, title, text]) => <div key={num} className="flex gap-5 border-b border-border px-6 py-8 last:border-0 md:border-b-0 md:border-r md:last:border-0 lg:px-10"><span className="text-gold-gradient font-serif text-3xl">{num}</span><div><h2 className="text-2xl text-foreground">{title}</h2><p className="mt-2 text-sm leading-7 text-muted-foreground">{text}</p></div></div>)}</div></section>

    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-36"><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end"><div><div className="eyebrow mb-5"><span className="gold-line w-10" /> Vores arbejde i praksis</div><h2 className="max-w-xl text-4xl leading-[1.04] text-foreground sm:text-6xl">Én partner.<br /><span className="text-gold-gradient">Flere løsninger.</span></h2></div><p className="max-w-md text-base leading-8 text-muted-foreground">Fra den daglige drift til de opgaver, der kræver ekstra præcision. Vi skaber rene rammer, som holder i hverdagen.</p></div><div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">{services.map(([num, title, image, desc, href], index) => <Link href={href} key={title} className={`editorial-card group relative overflow-hidden lg:col-span-2 ${index === 0 ? "lg:col-span-3" : index === 5 ? "lg:col-span-3" : index === 1 ? "sm:translate-y-10" : index === 3 ? "sm:-translate-y-4" : ""}`}><div className="relative aspect-[.76] overflow-hidden"><Image src={image} alt={title} fill className="object-cover transition duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-[#17130f]/90 via-[#17130f]/10 to-transparent" /><span className="absolute left-5 top-5 text-sm font-serif text-[#f3e4b0]">{num}</span><div className="absolute inset-x-0 bottom-0 p-6"><h3 className="text-2xl text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-white/80">{desc}</p><span className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#f3e4b0]">Udforsk <ArrowUpRight className="size-3 transition group-hover:translate-x-1 group-hover:-translate-y-1" /></span></div></div></Link>)}</div><div className="mt-20 flex justify-center"><Link href="/services" className="inline-flex min-h-11 items-center gap-3 border-b border-gold-dark/50 pb-2 text-sm uppercase tracking-widest text-gold-dark hover:border-gold">Se alle services <ArrowUpRight className="size-4" /></Link></div></section>

    <section className="bg-[#282723] py-24 text-white lg:py-32"><div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[.75fr_1.25fr] lg:px-8"><div><div className="eyebrow mb-5 text-[#f1d98a]"><span className="gold-line w-10" /> Kvalitet med system</div><h2 className="max-w-lg text-4xl leading-tight sm:text-6xl">Vi følger op på <span className="text-gold-gradient">kvaliteten.</span></h2><p className="mt-7 max-w-md leading-8 text-white/65">En professionel leverance er mere end synligt rene flader. Det er planlægning, kommunikation og konsekvent opfølgning.</p><Link href="/om-os/kvalitet" className="mt-9 inline-flex min-h-11 items-center gap-3 text-sm uppercase tracking-widest text-[#f1d98a]">Se vores tilgang <ArrowUpRight className="size-4" /></Link></div><div className="border-l border-white/15">{["Planlægning", "Udførelse", "Inspektion", "Opfølgning"].map((item,index) => <div key={item} className="flex min-h-20 items-center gap-6 border-b border-white/15 px-6 last:border-0"><span className="text-gold-gradient font-serif text-3xl">0{index+1}</span><div><h3 className="text-xl text-white">{item}</h3><p className="mt-1 text-sm text-white/55">Tydelige standarder og ansvar hele vejen.</p></div><Check className="ml-auto size-5 text-[#d4af37]" /></div>)}</div></div></section>

    <section className="bg-[#f1eee7] px-6 py-24 lg:py-32"><div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_.9fr] lg:px-8"><div className="relative aspect-[1.15] overflow-hidden"><Image src="/images/team-cleaning.jpg" alt="Success Cleaning team arbejder professionelt" fill className="object-cover" /><div className="absolute inset-0 bg-gradient-to-tr from-[#17130f]/35 to-transparent" /></div><div className="lg:pl-10"><div className="eyebrow mb-5"><span className="gold-line w-10" /> Mennesker gør forskellen</div><h2 className="text-4xl leading-tight text-foreground sm:text-6xl">Professionel service starter med <span className="text-gold-gradient">mennesker.</span></h2><p className="mt-7 max-w-lg leading-8 text-muted-foreground">I møder et team, der kender jeres lokation, forstår jeres behov og tager ansvar for resultatet — hver dag.</p><Link href="/om-os" className="mt-9 inline-flex min-h-11 items-center gap-3 border-b border-gold-dark/50 pb-2 text-sm uppercase tracking-widest text-gold-dark">Mød Success Cleaning <ArrowUpRight className="size-4" /></Link></div></div></section>

    <section className="relative overflow-hidden px-6 py-24 text-center lg:py-32"><div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(184,138,28,.10),transparent_42%)]" /><div className="relative mx-auto max-w-3xl"><div className="eyebrow justify-center"><span className="gold-line w-10" /> Klar til næste niveau <span className="gold-line w-10" /></div><h2 className="mt-6 text-4xl text-foreground sm:text-6xl">Skal vi tage ansvar for jeres rengøring?</h2><p className="mx-auto mt-6 max-w-xl leading-8 text-muted-foreground">Fortæl os om jeres lokation, behov og frekvens. Vi vender tilbage med en løsning, der passer til jeres drift.</p><Link href="/kontakt" className="gold-button mt-9 inline-flex h-14 items-center gap-3 px-9 text-sm font-semibold uppercase tracking-widest">Få et tilbud <ArrowUpRight className="size-4" /></Link></div></section>
  </main>
}

export const metadata = { title: "Succes Cleaning APS | Rene rammer. Stabil drift.", description: "Professionel erhvervsrengøring og facility services for danske virksomheder." }

function unused() { return null }
