import { pageMeta } from "@/lib/seo"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BriefcaseBusiness, Users } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"

export const metadata = pageMeta({ title: "Medarbejdere", description: "Mød menneskene bag Success Cleaning – erfarne rengøringsmedarbejdere med faste kunder, oplæring og ordentlige forhold.", path: "/om-os/medarbejdere" })

export default async function EmployeesPage() {
  const supabase = await createClient()
  const { data: employees } = await supabase
    .from("profiles")
    .select("id, full_name, phone, role")
    .eq("role", "employee")
    .order("full_name", { ascending: true })

  return (
    <main className="bg-background pt-20">
      <section className="border-b border-border bg-secondary/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="eyebrow">Om Success Cleaning / Medarbejdere</p>
          <div className="mt-6 max-w-3xl">
            <h1 className="text-5xl leading-[0.98] text-foreground md:text-7xl">
              Bag den gode service står <span className="text-gold-gradient">mennesker.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Vores medarbejdere er fundamentet for den stabilitet, kvalitet og ordentlighed,
              som kunderne møder i hverdagen.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12 flex items-end justify-between gap-6 border-b border-border pb-6">
            <div>
              <p className="eyebrow">Teamet</p>
              <h2 className="mt-3 text-3xl text-foreground md:text-4xl">Et hold med ansvar for resultatet</h2>
            </div>
            <Users className="hidden size-8 text-gold-dark md:block" aria-hidden="true" />
          </div>

          {employees?.length ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {employees.map((employee) => (
                <article key={employee.id} className="group border border-border bg-card">
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <Image
                      src="/images/about-team.jpg"
                      alt=""
                      fill
                      className="object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1 gold-gradient" />
                  </div>
                  <div className="p-6">
                    <p className="text-xs uppercase tracking-[0.22em] text-gold-dark">Success Cleaning</p>
                    <h3 className="mt-3 text-2xl text-foreground">{employee.full_name || "Medarbejder"}</h3>
                    <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                      <BriefcaseBusiness className="size-4 text-gold-dark" aria-hidden="true" />
                      Professionel rengøring og service
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="border border-border bg-card p-10 md:p-16">
              <p className="eyebrow">Teamet opdateres løbende</p>
              <h2 className="mt-4 max-w-xl text-3xl text-foreground">Vi glæder os til at præsentere vores team.</h2>
              <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
                Vi bygger teamet med samme omhu, som vi leverer vores service. Kontakt os, hvis du vil vide mere om menneskene bag Success Cleaning.
              </p>
              <Button asChild className="gold-button mt-8 rounded-none">
                <Link href="/kontakt">Kontakt os <ArrowRight data-icon="inline-end" /></Link>
              </Button>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
