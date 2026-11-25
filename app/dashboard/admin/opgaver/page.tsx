import Link from "next/link"
import { ArrowLeft, CalendarPlus, MapPin, Trash2, Users } from "lucide-react"
import { requireRolePage } from "@/lib/auth-guard"
import { createAdminClient } from "@/lib/supabase/admin"
import { listStaff } from "@/lib/backend/staff"
import { copenhagenToIso, dayKey, formatDay, formatTime } from "@/lib/time"
import { createJob, deleteJob, setAssignments, updateJobStatus } from "./actions"

export const dynamic = "force-dynamic"

type Job = { id: string; title: string | null; customer_name: string | null; address: string | null; scheduled_start: string | null; scheduled_end: string | null; notes: string | null; status: string | null; employee_note: string | null }

const statusLabels: Record<string, string> = { scheduled: "Planlagt", in_progress: "I gang", completed: "Udført", cancelled: "Aflyst" }

export default async function JobsPage({ searchParams }: { searchParams: Promise<{ vis?: string; fejl?: string; oprettet?: string }> }) {
  await requireRolePage(["admin"], "/dashboard/admin/opgaver")
  const { vis = "kommende", fejl, oprettet } = await searchParams
  const db = createAdminClient()
  const { staff } = await listStaff()
  const staffById = new Map(staff.map((s) => [s.id, s]))

  const todayKey = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Copenhagen" })
  const startOfToday = new Date(copenhagenToIso(todayKey, "00:00") ?? Date.now())
  let query = db.from("jobs").select("*").order("scheduled_start", { ascending: vis !== "tidligere" }).limit(200)
  if (vis === "kommende") query = query.gte("scheduled_start", startOfToday.toISOString())
  if (vis === "tidligere") query = query.lt("scheduled_start", startOfToday.toISOString())
  const { data, error } = await query
  const jobs = (data ?? []) as Job[]

  const { data: assignments } = await db.from("job_assignments").select("job_id, employee_id").in("job_id", jobs.map((j) => j.id).length ? jobs.map((j) => j.id) : ["00000000-0000-0000-0000-000000000000"])
  const assigned = new Map<string, string[]>()
  for (const a of assignments ?? []) assigned.set(String(a.job_id), [...(assigned.get(String(a.job_id)) ?? []), String(a.employee_id)])

  const groups = new Map<string, Job[]>()
  for (const job of jobs) {
    const key = job.scheduled_start ? dayKey(job.scheduled_start) : "uden-dato"
    groups.set(key, [...(groups.get(key) ?? []), job])
  }
  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Copenhagen" })

  return (
    <main className="admin-shell">
      <div className="admin-workspace">
        <Link href="/dashboard/admin" className="admin-back"><ArrowLeft className="size-4" /> Tilbage til overblik</Link>
        <p className="admin-eyebrow">Administration / Opgaver</p>
        <div className="admin-workspace-heading">
          <div><h1>Opgaver</h1><p>Opret rengøringsopgaver og tildel dem til medarbejderne. De ser dem med det samme i medarbejderportalen.</p></div>
        </div>

        {oprettet && <p className="admin-notice is-ok" role="status">Opgaven er oprettet.</p>}
        {fejl && <p className="admin-notice is-error" role="alert">{fejl}</p>}
        {error && <p className="admin-notice is-error" role="alert">Opgaver kræver database-opdateringen: {error.message}</p>}
        {!staff.length && <p className="admin-notice">Der er ingen medarbejdere endnu. <Link href="/dashboard/admin/brugere">Invitér en medarbejder</Link> for at kunne tildele opgaver.</p>}

        <details className="admin-form" open={!jobs.length}>
          <summary><CalendarPlus className="size-4" aria-hidden="true" /> Opret ny opgave</summary>
          <form action={createJob} className="admin-form-grid">
            <label>Opgave *<input name="title" required placeholder="Fx Ugentlig kontorrengøring" /></label>
            <label>Kunde<input name="customer_name" placeholder="Firmanavn" /></label>
            <label className="span-2">Adresse *<input name="address" required placeholder="Vejnavn 1, 8600 Silkeborg" /></label>
            <label>Dato *<input name="date" type="date" required defaultValue={today} /></label>
            <div className="admin-form-row"><label>Fra<input name="start" type="time" defaultValue="07:00" /></label><label>Til<input name="end" type="time" defaultValue="09:00" /></label></div>
            <label className="span-2">Instruktioner til medarbejderen<textarea name="notes" rows={3} placeholder="Nøglekode, særlige ønsker, hvad der skal gøres…" /></label>
            {staff.length > 0 && (
              <fieldset className="span-2"><legend>Tildel medarbejdere</legend>
                <div className="admin-checks">{staff.map((s) => <label key={s.id}><input type="checkbox" name="employees" value={s.id} /> {s.name}</label>)}</div>
              </fieldset>
            )}
            <div className="admin-form-actions span-2"><button type="submit" className="admin-primary">Opret opgave</button></div>
          </form>
        </details>

        <nav className="admin-tabs" aria-label="Filter">
          {[["kommende", "Kommende"], ["tidligere", "Tidligere"], ["alle", "Alle"]].map(([value, label]) => <Link key={value} href={`?vis=${value}`} aria-current={vis === value ? "page" : undefined}>{label}</Link>)}
        </nav>

        {jobs.length ? [...groups.entries()].map(([day, dayJobs]) => (
          <section key={day} className="admin-job-day">
            <h2 className="admin-subheading">{day === "uden-dato" ? "Uden dato" : day === today ? `I dag · ${formatDay(dayJobs[0].scheduled_start!)}` : formatDay(dayJobs[0].scheduled_start!)}</h2>
            {dayJobs.map((job) => {
              const ids = assigned.get(job.id) ?? []
              return (
                <article key={job.id} className={`admin-job status-${job.status ?? "scheduled"}`}>
                  <header>
                    <div>
                      <strong>{job.title || "Opgave"}</strong>
                      <small>{job.scheduled_start ? `${formatTime(job.scheduled_start)}${job.scheduled_end ? `–${formatTime(job.scheduled_end)}` : ""}` : ""}{job.customer_name ? ` · ${job.customer_name}` : ""}</small>
                    </div>
                    <form action={updateJobStatus} className="admin-inline-form">
                      <input type="hidden" name="id" value={job.id} />
                      <select name="status" defaultValue={job.status ?? "scheduled"} aria-label="Status">
                        {Object.entries(statusLabels).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                      </select>
                      <button type="submit">Gem</button>
                    </form>
                  </header>
                  {job.address && <p><MapPin className="size-4" aria-hidden="true" /> <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(job.address)}`} target="_blank" rel="noreferrer">{job.address}</a></p>}
                  {job.notes && <p className="admin-job-notes">{job.notes}</p>}
                  {job.employee_note && <p className="admin-job-notes is-employee">Medarbejderens note: {job.employee_note}</p>}
                  <details>
                    <summary><Users className="size-4" aria-hidden="true" /> {ids.length ? ids.map((id) => staffById.get(id)?.name ?? "Ukendt").join(", ") : "Ingen tildelt"}</summary>
                    <form action={setAssignments} className="admin-inline-form">
                      <input type="hidden" name="id" value={job.id} />
                      <div className="admin-checks">{staff.map((s) => <label key={s.id}><input type="checkbox" name="employees" value={s.id} defaultChecked={ids.includes(s.id)} /> {s.name}</label>)}</div>
                      <button type="submit">Gem tildeling</button>
                    </form>
                  </details>
                  <form action={deleteJob} className="admin-job-delete">
                    <input type="hidden" name="id" value={job.id} />
                    <button type="submit"><Trash2 className="size-4" aria-hidden="true" /> Slet opgave</button>
                  </form>
                </article>
              )
            })}
          </section>
        )) : !error && <div className="admin-empty-state admin-empty-state-compact"><strong>0</strong><span>opgaver</span><p>Opret den første opgave ovenfor.</p></div>}
      </div>
    </main>
  )
}
