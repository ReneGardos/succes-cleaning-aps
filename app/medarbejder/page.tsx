import Link from "next/link"
import { CheckCircle2, Clock, MapPin, Play } from "lucide-react"
import { requireRolePage } from "@/lib/auth-guard"
import { createAdminClient } from "@/lib/supabase/admin"
import { privateMeta } from "@/lib/seo"
import { copenhagenToIso, dayKey, formatDay, formatTime } from "@/lib/time"
import { updateMyJob } from "./actions"

export const metadata = privateMeta
export const dynamic = "force-dynamic"

type Job = { id: string; title: string | null; customer_name: string | null; address: string | null; scheduled_start: string | null; scheduled_end: string | null; notes: string | null; status: string | null; employee_note: string | null }

const statusLabels: Record<string, string> = { scheduled: "Planlagt", in_progress: "I gang", completed: "Udført", cancelled: "Aflyst" }

export default async function EmployeePage({ searchParams }: { searchParams: Promise<{ vis?: string }> }) {
  const { user, fullName } = await requireRolePage(["employee", "admin"], "/medarbejder")
  const { vis = "kommende" } = await searchParams
  const db = createAdminClient()

  const { data: assignments, error } = await db.from("job_assignments").select("job_id").eq("employee_id", user.id)
  const ids = (assignments ?? []).map((a) => String(a.job_id))
  const todayKey = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Copenhagen" })
  const startOfToday = copenhagenToIso(todayKey, "00:00") ?? new Date().toISOString()

  let jobs: Job[] = []
  if (ids.length) {
    let query = db.from("jobs").select("*").in("id", ids).neq("status", "cancelled")
    query = vis === "udfoert" ? query.lt("scheduled_start", startOfToday).order("scheduled_start", { ascending: false }).limit(50) : query.gte("scheduled_start", startOfToday).order("scheduled_start", { ascending: true }).limit(100)
    const { data } = await query
    jobs = (data ?? []) as Job[]
  }
  const groups = new Map<string, Job[]>()
  for (const job of jobs) {
    const key = job.scheduled_start ? dayKey(job.scheduled_start) : "uden-dato"
    groups.set(key, [...(groups.get(key) ?? []), job])
  }
  const todayCount = groups.get(todayKey)?.length ?? 0

  return (
    <main className="min-h-screen bg-secondary/30 px-4 pb-16 pt-28">
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-primary">Medarbejderportal</p>
            <h1 className="font-serif text-4xl font-semibold tracking-tight">Hej {(fullName || user.email || "").split(" ")[0]}</h1>
            <p className="mt-2 text-muted-foreground">{todayCount ? `Du har ${todayCount} opgave${todayCount === 1 ? "" : "r"} i dag.` : "Du har ingen opgaver i dag."}</p>
          </div>
          <form action="/auth/sign-out" method="post"><button type="submit" className="rounded-md border border-border bg-background px-4 py-2 text-sm">Log ud</button></form>
        </div>

        <nav className="flex gap-2" aria-label="Filter">
          {[["kommende", "Kommende"], ["udfoert", "Tidligere"]].map(([value, label]) => (
            <Link key={value} href={`?vis=${value}`} aria-current={vis === value ? "page" : undefined} className={`rounded-full border px-4 py-2 text-sm ${vis === value ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"}`}>{label}</Link>
          ))}
        </nav>

        {error && <p className="rounded-lg border border-destructive/40 bg-background p-4 text-sm text-destructive">Opgaver kan ikke vises endnu. Kontakt kontoret.</p>}

        {jobs.length ? [...groups.entries()].map(([day, dayJobs]) => (
          <section key={day} className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{day === todayKey ? "I dag" : day === "uden-dato" ? "Uden dato" : formatDay(dayJobs[0].scheduled_start!)}</h2>
            {dayJobs.map((job) => (
              <article key={job.id} className={`flex flex-col gap-3 rounded-xl border bg-background p-5 ${job.status === "completed" ? "opacity-70" : ""}`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">{job.title || "Opgave"}</h3>
                    {job.customer_name && <p className="text-sm text-muted-foreground">{job.customer_name}</p>}
                  </div>
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium">{statusLabels[job.status ?? "scheduled"]}</span>
                </div>
                {job.scheduled_start && <p className="flex items-center gap-2 text-sm"><Clock className="size-4" aria-hidden="true" /> {formatTime(job.scheduled_start)}{job.scheduled_end ? `–${formatTime(job.scheduled_end)}` : ""}</p>}
                {job.address && <a className="flex items-center gap-2 text-sm font-medium text-primary underline" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(job.address)}`} target="_blank" rel="noreferrer"><MapPin className="size-4" aria-hidden="true" /> {job.address}</a>}
                {job.notes && <p className="whitespace-pre-wrap rounded-lg bg-secondary/60 p-3 text-sm">{job.notes}</p>}
                {job.status !== "completed" && (
                  <form action={updateMyJob} className="flex flex-col gap-2">
                    <input type="hidden" name="id" value={job.id} />
                    <label className="text-sm">Note til kontoret (valgfri)
                      <textarea name="note" rows={2} defaultValue={job.employee_note ?? ""} className="mt-1 w-full rounded-md border border-border bg-background p-2 text-sm" />
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {job.status !== "in_progress" && <button type="submit" name="status" value="in_progress" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-4 text-sm font-medium"><Play className="size-4" aria-hidden="true" /> Start opgave</button>}
                      <button type="submit" name="status" value="completed" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground"><CheckCircle2 className="size-4" aria-hidden="true" /> Markér som udført</button>
                    </div>
                  </form>
                )}
                {job.status === "completed" && job.employee_note && <p className="text-sm text-muted-foreground">Din note: {job.employee_note}</p>}
              </article>
            ))}
          </section>
        )) : !error && <div className="rounded-xl border bg-background p-8 text-center text-muted-foreground">{vis === "udfoert" ? "Ingen tidligere opgaver." : "Du har ingen kommende opgaver. Nye opgaver vises her, når kontoret tildeler dem."}</div>}
      </div>
    </main>
  )
}
