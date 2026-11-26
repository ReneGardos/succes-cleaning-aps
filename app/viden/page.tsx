import Link from "next/link"
import { pageMeta } from "@/lib/seo"
import { articles } from "@/lib/articles"

export const metadata = pageMeta({ title: "Viden om rengøring og hygiejne", description: "Råd og viden om erhvervsrengøring: priser, rengøringsaftaler, frekvens, tjeklister og trappevask – skrevet af Success Cleaning i Silkeborg.", path: "/viden" })

export default function KnowledgePage() {
  return (
    <main className="bootstrap-page">
      <section className="bootstrap-hero"><div className="bootstrap-container"><span className="bootstrap-eyebrow">Viden / Success Cleaning</span><h1>Viden, råd og inspiration til en renere arbejdsdag.</h1><p>Praktisk viden om rengøring, arbejdsmiljø og gode aftaler for virksomheder og ejendomme.</p></div></section>
      <section className="bootstrap-container bootstrap-section">
        <div className="bootstrap-card-grid">
          {articles.map((a, index) => (
            <article className="bootstrap-card" key={a.slug}>
              <span className="bootstrap-card-number">{String(index + 1).padStart(2, "0")}</span>
              <h2><Link href={`/viden/${a.slug}`}>{a.title}</Link></h2>
              <p>{a.description}</p>
              <Link href={`/viden/${a.slug}`}>Læs artiklen ({a.readMinutes} min.)</Link>
            </article>
          ))}
        </div>
        <p style={{ marginTop: 32 }}>Leder du efter praktiske guides? Se <Link href="/viden/rengoeringsguides">rengøringsguides</Link> – eller få et <Link href="/tilbud">gratis tilbud</Link>.</p>
      </section>
    </main>
  )
}
