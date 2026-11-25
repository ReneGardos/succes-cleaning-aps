import Link from "next/link"
import { pageMeta } from "@/lib/seo"
export const metadata = pageMeta({ title: "Uopfordret ansøgning", description: "Send en uopfordret ansøgning til Success Cleaning og bliv en del af vores rengøringsteam i Midtjylland.", path: "/karriere/uopfordret-ansoegning" })
export default function ApplicationPage(){return <main className="bootstrap-page"><section className="bootstrap-container bootstrap-section"><span className="bootstrap-eyebrow">Karriere</span><h1>Uopfordret ansøgning</h1><p>Fortæl kort om dig selv, din erfaring og hvorfor du gerne vil være en del af Success Cleaning. Send din henvendelse via kontaktformularen.</p><Link className="bootstrap-btn bootstrap-btn-primary" href="/kontakt">Send henvendelse</Link></section></main>}
