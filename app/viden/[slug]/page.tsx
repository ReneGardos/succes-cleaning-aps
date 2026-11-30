import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, Clock, Phone } from "lucide-react"
import { articleBySlug, articles } from "@/lib/articles"
import { activeServices, siteContact } from "@/lib/site-data"
import { cities, siteUrl } from "@/lib/local-seo"
import { pageMeta } from "@/lib/seo"

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = articleBySlug(slug)
  if (!article) return {}
  return pageMeta({ title: article.metaTitle, description: article.description, path: `/viden/${article.slug}` })
}

const fmtDate = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("da-DK", { day: "numeric", month: "long", year: "numeric" })

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = articleBySlug(slug)
  if (!article) notFound()
  const related = article.services.map((s) => activeServices.find((x) => x.slug === s)).filter(Boolean)
  const more = articles.filter((a) => a.slug !== article.slug).slice(0, 3)
  const url = `${siteUrl}/viden/${article.slug}`

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.description,
      datePublished: article.published,
      dateModified: article.published,
      inLanguage: "da-DK",
      mainEntityOfPage: url,
      image: `${siteUrl}/images/hero-team-blue.png`,
      author: { "@type": "Organization", name: "Success Cleaning ApS", url: siteUrl },
      publisher: { "@type": "Organization", name: "Success Cleaning ApS", logo: { "@type": "ImageObject", url: `${siteUrl}/images/email-logo.png` } },
    },
    ...(article.faq.length ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: article.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] : []),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Forside", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Viden", item: `${siteUrl}/viden` },
        { "@type": "ListItem", position: 3, name: article.title, item: url },
      ],
    },
  ]

  return (
    <main className="bg-background">
      {schema.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <article>
        <header className="bg-[#102D46] text-white">
          <div className="mx-auto max-w-3xl px-5 py-14 md:py-20">
            <nav aria-label="Brødkrumme" className="mb-5 text-sm text-white/70"><Link href="/" className="hover:text-white">Forside</Link> / <Link href="/viden" className="hover:text-white">Viden</Link></nav>
            <h1 className="text-balance font-serif text-3xl font-bold tracking-tight md:text-5xl">{article.title}</h1>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-white/85">{article.intro}</p>
            <p className="mt-6 flex items-center gap-2 text-sm text-[#E7D5AE]"><Clock className="size-4" aria-hidden="true" /> {article.readMinutes} min. læsning · {fmtDate(article.published)} · Success Cleaning</p>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-5 py-12">
          {article.sections.map((s) => (
            <section key={s.heading} className="mb-10">
              <h2 className="font-serif text-2xl font-bold tracking-tight text-[#102D46]">{s.heading}</h2>
              {s.paragraphs.map((p) => <p key={p.slice(0, 30)} className="mt-4 text-pretty leading-relaxed text-[#263746]">{p}</p>)}
              {s.list && <ul className="mt-4 flex flex-col gap-2">{s.list.map((li) => <li key={li} className="flex gap-3 leading-relaxed text-[#263746]"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#C6A467]" aria-hidden="true" />{li}</li>)}</ul>}
            </section>
          ))}

          {article.faq.length > 0 && (
            <section className="mb-10">
              <h2 className="font-serif text-2xl font-bold tracking-tight text-[#102D46]">Ofte stillede spørgsmål</h2>
              <div className="mt-4 divide-y rounded-xl border">
                {article.faq.map((f) => (
                  <details key={f.q} className="p-5"><summary className="cursor-pointer list-none font-semibold">{f.q}</summary><p className="mt-3 leading-relaxed text-muted-foreground">{f.a}</p></details>
                ))}
              </div>
            </section>
          )}

          <aside className="rounded-xl bg-[#F7F5F0] p-6 md:p-8">
            <h2 className="font-serif text-xl font-bold text-[#102D46]">Vil I have hjælp til rengøringen?</h2>
            <p className="mt-2 text-muted-foreground">Vi leverer erhvervsrengøring i hele Midtjylland fra Silkeborg. Få en gratis gennemgang og et fast tilbud.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/tilbud" className="inline-flex items-center gap-2 rounded-md bg-[#102D46] px-5 py-3 font-semibold text-white">Få et gratis tilbud <ArrowRight className="size-4" aria-hidden="true" /></Link>
              <a href={siteContact.phoneHref} className="inline-flex items-center gap-2 rounded-md border border-[#102D46]/30 px-5 py-3 font-semibold text-[#102D46]"><Phone className="size-4" aria-hidden="true" /> {siteContact.phoneDisplay}</a>
            </div>
            {related.length > 0 && <p className="mt-5 text-sm text-muted-foreground">Læs mere: {related.map((s, i) => <span key={s!.slug}>{i > 0 && " · "}<Link href={`/services/${s!.slug}`} className="font-medium text-[#927039] underline">{s!.title}</Link></span>)} · <Link href="/rengoering-midtjylland" className="font-medium text-[#927039] underline">Erhvervsrengøring i Midtjylland</Link></p>}
          </aside>
        </div>
      </article>

      <section className="border-t bg-secondary/30">
        <div className="mx-auto max-w-5xl px-5 py-12">
          <h2 className="font-serif text-2xl font-bold tracking-tight">Læs også</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {more.map((a) => (
              <Link key={a.slug} href={`/viden/${a.slug}`} className="rounded-xl border bg-background p-5 hover:border-[#C6A467]"><strong className="block">{a.title}</strong><span className="mt-2 block text-sm text-muted-foreground">{a.description.slice(0, 110)}…</span></Link>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted-foreground">Erhvervsrengøring i {cities.slice(0, 6).map((c, i) => <span key={c.slug}>{i > 0 && ", "}<Link href={`/erhvervsrengoering/${c.slug}`} className="underline">{c.name}</Link></span>)} og resten af Midtjylland.</p>
        </div>
      </section>
    </main>
  )
}
