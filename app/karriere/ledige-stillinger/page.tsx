import Link from "next/link"
import { pageMeta } from "@/lib/seo"
export const metadata = pageMeta({ title: "Ledige stillinger", description: "Se aktuelle ledige stillinger hos Success Cleaning – rengøringsjob i Silkeborg, Aarhus, Herning og resten af Midtjylland.", path: "/karriere/ledige-stillinger" })
export default function VacanciesPage(){return <main className="bootstrap-page"><section className="bootstrap-container bootstrap-section"><span className="bootstrap-eyebrow">Karriere</span><h1>Ledige stillinger</h1><p>Vi har ikke nogen aktive stillingsopslag lige nu. Du er altid velkommen til at sende en uopfordret henvendelse.</p><Link className="bootstrap-btn bootstrap-btn-primary" href="/karriere/uopfordret-ansoegning">Send uopfordret ansøgning</Link></section></main>}
