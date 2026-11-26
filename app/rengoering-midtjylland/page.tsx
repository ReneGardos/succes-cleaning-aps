import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react"
import { pageMeta } from "@/lib/seo"
import { activeServices, siteContact } from "@/lib/site-data"
import { cities, siteUrl } from "@/lib/local-seo"

export const metadata = pageMeta({
  title: "Rengøring i Midtjylland – erhverv, trappevask og vinduer",
  description: "Rengøring i Midtjylland: erhvervs- og kontorrengøring, trappevask, vinduespolering, hoved- og flytterengøring. Lokalt firma fra Silkeborg. Gratis tilbud.",
  path: "/rengoering-midtjylland",
  image: "/images/svc-business.png",
})

const faqs = [
  { q: "Hvor i Midtjylland gør I rent?", a: `Vi har base i Silkeborg og gør rent i hele Midtjylland, bl.a. ${cities.filter((c) => c.kind !== "region").map((c) => c.name).join(", ")}. Ligger I uden for listen, så spørg – vi finder ofte en løsning.` },
  { q: "Hvilke typer rengøring tilbyder I?", a: "Fast erhvervsrengøring og kontorrengøring, butiks-, institutions- og industrirengøring, trappevask og ejendomsservice, vinduespolering samt hovedrengøring, flytterengøring og specialrengøring som enkeltopgaver." },
  { q: "Hvad koster rengøring i Midtjylland?", a: "Prisen afhænger af areal, typen af lokaler, hvor ofte der skal gøres rent og på hvilket tidspunkt. Efter en gratis gennemgang får I en fast pris. Brug prisberegneren for et første overslag." },
  { q: "Kan I gøre rent uden for åbningstid?", a: "Ja. Vi planlægger rengøringen, så den forstyrrer mindst muligt – tidligt om morgenen, om aftenen eller i weekenden." },
  { q: "Tager I også enkeltopgaver?", a: "Ja. Ud over faste aftaler løser vi hovedrengøring, flytterengøring, vinduespolering og specialrengøring som enkeltstående opgaver." },
  { q: "Hvordan får vi et tilbud?", a: `Udfyld tilbudsformularen eller ring på ${siteContact.phoneDisplay}. Vi aftaler en kort gennemgang af lokalerne og sender derefter et skriftligt, uforpligtende tilbud.` },
]

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Rengøring",
    name: "Rengøring i Midtjylland",
    provider: { "@type": "LocalBusiness", name: "Success Cleaning ApS", telephone: siteContact.phoneDisplay, url: siteUrl },
    areaServed: cities.filter((c) => c.kind !== "region").map((c) => ({ "@type": "City", name: c.name })),
    hasOfferCatalog: { "@type": "OfferCatalog", name: "Rengøringsydelser", itemListElement: activeServices.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, url: `${siteUrl}/services/${s.slug}` } })) },
  },
  { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Forside", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Rengøring i Midtjylland", item: `${siteUrl}/rengoering-midtjylland` },
    ],
  },
]

const groups = [
  { title: "Fast rengøring for virksomheder", slugs: ["erhvervsrengoering", "kontorrengoering", "butiksrengoring", "institutionsrengoring", "industrirengoering"] },
  { title: "Ejendomme og opgange", slugs: ["trappevask", "ejendomsservice", "vinduespolering"] },
  { title: "Enkeltopgaver", slugs: ["hovedrengoering", "flytterengoering", "specialrengoering"] },
]

export default function CleaningMidtjyllandPage() {
  const bySlug = new Map(activeServices.map((s) => [s.slug, s]))
  return (
    <main className="bg-background">
      {schema.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}

      <section className="relative overflow-hidden bg-[#161f2b] text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <nav aria-label="Brødkrumme" className="mb-5 text-sm text-white/70"><Link href="/" className="hover:text-white">Forside</Link> / <span>Rengøring i Midtjylland</span></nav>
            <h1 className="text-balance font-serif text-4xl font-bold tracking-tight md:text-5xl">Rengøring i Midtjylland</h1>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-white/85">Success Cleaning er et lokalt rengøringsfirma fra Silkeborg. Vi leverer erhvervsrengøring og rengøring i hele Midtjylland – til virksomheder, institutioner, butikker og boligforeninger – med fast kontaktperson, tydelige aftaler og løbende opfølgning.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/tilbud" className="inline-flex items-center gap-2 rounded-md bg-[#b8913f] px-6 py-3 font-semibold text-white hover:bg-[#a5812f]">Få et gratis tilbud <ArrowRight className="size-4" aria-hidden="true" /></Link>
              <a href={siteContact.phoneHref} className="inline-flex items-center gap-2 rounded-md border border-white/40 px-6 py-3 font-semibold hover:bg-white/10"><Phone className="size-4" aria-hidden="true" /> {siteContact.phoneDisplay}</a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image src="/images/svc-business.png" alt="Rengøringsmedarbejder fra Success Cleaning gør rent i et kontor i Midtjylland" fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-serif text-3xl font-bold tracking-tight">Al slags rengøring – samlet hos ét lokalt firma</h2>
        <p className="mt-4 max-w-3xl text-pretty leading-relaxed text-muted-foreground">Mange virksomheder i Midtjylland har brug for mere end én type rengøring: daglig rengøring af kontoret, trappevask i ejendommen, vinduespolering et par gange om året og en grundig hovedrengøring ved behov. Hos os kan det samles i én aftale med én kontaktperson, så I slipper for at koordinere flere leverandører.</p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {groups.map((g) => (
            <div key={g.title}>
              <h3 className="text-lg font-semibold">{g.title}</h3>
              <ul className="mt-3 flex flex-col gap-2">
                {g.slugs.map((slug) => bySlug.get(slug)).filter(Boolean).map((s) => (
                  <li key={s!.slug}><Link href={`/services/${s!.slug}`} className="group flex items-start gap-2 rounded-lg border p-3 hover:border-[#b8913f]"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#b8913f]" aria-hidden="true" /><span><strong className="block group-hover:underline">{s!.title}</strong><span className="text-sm text-muted-foreground">{s!.description}</span></span></Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary/40">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-serif text-3xl font-bold tracking-tight">Erhvervsrengøring i hele Midtjylland</h2>
          <p className="mt-4 max-w-3xl text-pretty leading-relaxed text-muted-foreground">Vi kører fra Silkeborg og dækker byerne herunder. Kort afstand betyder, at vi kan starte hurtigt, holde de samme folk på jeres opgave og komme ud, hvis noget skal justeres.</p>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {cities.map((c) => (
              <li key={c.slug}><Link href={`/erhvervsrengoering/${c.slug}`} className="flex items-center gap-2 rounded-lg border bg-background p-4 font-medium hover:border-[#b8913f]"><MapPin className="size-4 text-[#b8913f]" aria-hidden="true" /> Rengøring {c.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-3xl font-bold tracking-tight">Sådan foregår det</h2>
          <ol className="mt-6 flex flex-col gap-5">
            {[
              ["Kontakt", "I fortæller om lokaler, behov og ønsket tidspunkt – via formular eller telefon."],
              ["Gennemgang", "Vi ser lokalerne og aftaler, hvad der skal gøres hvor og hvor ofte."],
              ["Fast tilbud", "I får et skriftligt tilbud med fast pris og tydelige vilkår."],
              ["Opstart og opfølgning", "Vi starter på en aftalt dato og følger løbende op på kvaliteten med jer."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-4"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#161f2b] font-semibold text-white">{i + 1}</span><span><strong className="block">{t}</strong><span className="text-muted-foreground">{d}</span></span></li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="font-serif text-3xl font-bold tracking-tight">Hvad koster rengøring?</h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">Prisen på rengøring afhænger af antal kvadratmeter, typen af lokaler, hvor ofte der gøres rent, og om det skal ske uden for normal arbejdstid. Vi giver altid en fast pris efter en gratis gennemgang, så der ikke kommer overraskelser.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/prisberegner" className="inline-flex items-center gap-2 rounded-md bg-[#161f2b] px-5 py-3 font-semibold text-white">Prøv prisberegneren <ArrowRight className="size-4" aria-hidden="true" /></Link>
            <Link href="/priser" className="inline-flex items-center gap-2 rounded-md border px-5 py-3 font-semibold">Læs om priser</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-20">
        <h2 className="font-serif text-3xl font-bold tracking-tight">Spørgsmål om rengøring i Midtjylland</h2>
        <div className="mt-6 divide-y rounded-xl border">
          {faqs.map((f) => (
            <details key={f.q} className="group p-5">
              <summary className="cursor-pointer list-none font-semibold">{f.q}</summary>
              <p className="mt-3 leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  )
}
