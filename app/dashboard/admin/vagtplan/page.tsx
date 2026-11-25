import Link from "next/link"
import { CalendarPlus, ChevronLeft, ChevronRight, MapPin, Users, X } from "lucide-react"
import { requireRolePage } from "@/lib/auth-guard"
import { listStaff } from "@/lib/backend/staff"
import { loadLocations, loadShifts, shiftAddress, shiftName, type Shift } from "@/lib/backend/shifts"
import { createAdminClient } from "@/lib/supabase/admin"
import { mapsLink } from "@/lib/geo"
import { addDays, copenhagenToIso, dayKey, formatTime, mondayOf, todayLocal, weekNumber } from "@/lib/time"
import { createShifts, deleteShift, updateShift } from "./actions"

export const dynamic = "force-dynamic"

const weekdayNames = ["Man", "Tir", "Ons", "Tor", "Fre", "Lør", "Søn"]
const statusLabels: Record<string, string> = { scheduled: "Planlagt", in_progress: "I gang", completed: "Udført", cancelled: "Aflyst" }
const localDate = (iso: string) => dayKey(iso)
const localTime = (iso: string | null) => (iso ? formatTime(iso) : "")

function ShiftCard({ shift, names, week, checkedIn }: { shift: Shift; names: Map<string, string>; week: string; checkedIn: Set<string> }) {
  const missing = Math.max(0, shift.max_staff - shift.employeeIds.length)
  return (
    <Link href={`?uge=${week}&vagt=${shift.id}`} className={`admin-shift status-${shift.status}${missing ? " is-understaffed" : ""}`} scroll={false}>
      <span className="admin-shift-time">{localTime(shift.scheduled_start)}{shift.scheduled_end ? `–${localTime(shift.scheduled_end)}` : ""}</span>
      <strong>{shiftName(shift)}</strong>
      <span className="admin-shift-people">
        {shift.employeeIds.map((id) => <span key={id} className={checkedIn.has(`${shift.id}|${id}`) ? "is-in" : ""}>{names.get(id)?.split(" ")[0] ?? "?"}</span>)}
        {missing > 0 && <span className={shift.is_open ? "is-open" : "is-missing"}>{shift.is_open ? `${missing} ledig` : `mangler ${missing}`}</span>}
      </span>
    </Link>
  )
}

export default async function ShiftPlanPage({ searchParams }: { searchParams: Promise<{ uge?: string; vagt?: string; ny?: string; dato?: string; fejl?: string; oprettet?: string; gemt?: string; slettet?: string }> }) {
  await requireRolePage(["admin"], "/dashboard/admin/vagtplan")
  const sp = await searchParams
  const today = todayLocal()
  const week = mondayOf(sp.uge && /^\d{4}-\d{2}-\d{2}$/.test(sp.uge) ? sp.uge : today)
  const days = Array.from({ length: 7 }, (_, i) => addDays(week, i))
  const from = copenhagenToIso(week, "00:00")!
  const to = copenhagenToIso(addDays(week, 7), "00:00")!

  const [{ shifts, error }, { staff }, { locations }] = await Promise.all([loadShifts(from, to), listStaff(), loadLocations()])
  const names = new Map(staff.map((s) => [s.id, s.name]))
  const { data: openEntries } = await createAdminClient().from("time_entries").select("job_id, employee_id").is("check_out_at", null)
  const checkedIn = new Set((openEntries ?? []).map((e) => `${e.job_id}|${e.employee_id}`))

  const byDay = new Map(days.map((d) => [d, [] as Shift[]]))
  for (const s of shifts) if (s.scheduled_start) byDay.get(localDate(s.scheduled_start))?.push(s)
  const selected = sp.vagt ? shifts.find((s) => s.id === sp.vagt) : undefined
  const totalHours = shifts.reduce((sum, s) => sum + (s.scheduled_start && s.scheduled_end ? (new Date(s.scheduled_end).getTime() - new Date(s.scheduled_start).getTime()) / 3600000 * Math.max(1, s.employeeIds.length) : 0), 0)
  const understaffed = shifts.filter((s) => s.status !== "cancelled" && s.employeeIds.length < s.max_staff).length

  return (
    <main className="admin-shell">
      <div className="admin-workspace admin-workspace-wide">
        <p className="admin-eyebrow">Administration / Vagtplan</p>
        <div className="admin-workspace-heading">
          <div><h1>Vagtplan</h1><p>Uge {weekNumber(week)} · {shifts.length} vagter · {Math.round(totalHours)} planlagte timer{understaffed ? ` · ${understaffed} mangler folk` : ""}</p></div>
          <div className="admin-week-nav">
            <Link href={`?uge=${addDays(week, -7)}`} aria-label="Forrige uge"><ChevronLeft className="size-4" /></Link>
            <Link href={`?uge=${mondayOf(today)}`}>I dag</Link>
            <Link href={`?uge=${addDays(week, 7)}`} aria-label="Næste uge"><ChevronRight className="size-4" /></Link>
            <Link href={`?uge=${week}&ny=1`} className="admin-primary"><CalendarPlus className="size-4" /> Ny vagt</Link>
          </div>
        </div>

        {sp.oprettet && <p className="admin-notice is-ok" role="status">{sp.oprettet} vagt{sp.oprettet === "1" ? "" : "er"} oprettet.</p>}
        {sp.gemt && <p className="admin-notice is-ok" role="status">Vagten er gemt.</p>}
        {sp.slettet && <p className="admin-notice is-ok" role="status">{sp.slettet} vagt{sp.slettet === "1" ? "" : "er"} slettet.</p>}
        {sp.fejl && <p className="admin-notice is-error" role="alert">{sp.fejl}</p>}
        {error && <p className="admin-notice is-error" role="alert">{error}</p>}
        {!staff.length && <p className="admin-notice">Der er ingen medarbejdere endnu. <Link href="/dashboard/admin/brugere">Invitér medarbejdere</Link>.</p>}
        {!locations.length && <p className="admin-notice">Tip: <Link href="/dashboard/admin/steder">Opret jeres steder</Link>, så medarbejderne kan tjekke ind med GPS.</p>}

        {sp.ny && (
          <form action={createShifts} className="admin-form" id="ny-vagt">
            <div className="admin-form-title"><h2>Ny vagt</h2><Link href={`?uge=${week}`} aria-label="Luk"><X className="size-4" /></Link></div>
            <input type="hidden" name="uge" value={week} />
            <div className="admin-form-grid">
              <label>Sted
                <select name="location_id" defaultValue="">
                  <option value="">– Anden adresse –</option>
                  {locations.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
                </select>
              </label>
              <label>Adresse (hvis ikke et gemt sted)<input name="address" placeholder="Vejnavn 1, 8600 Silkeborg" /></label>
              <label className="span-2">Titel (valgfri)<input name="title" placeholder="Fx Daglig rengøring" /></label>
              <label>Dato *<input name="date" type="date" required defaultValue={sp.dato ?? (week > today ? week : today)} /></label>
              <div className="admin-form-row"><label>Fra *<input name="start" type="time" required defaultValue="07:00" /></label><label>Til<input name="end" type="time" defaultValue="10:00" /></label></div>
              <fieldset className="span-2"><legend>Gentag på ugedage (valgfrit)</legend>
                <div className="admin-checks">{weekdayNames.map((n, i) => <label key={n}><input type="checkbox" name="weekdays" value={i} /> {n}</label>)}</div>
              </fieldset>
              <label>Antal uger<input name="weeks" type="number" min={1} max={52} defaultValue={1} /></label>
              <label>Antal medarbejdere på vagten<input name="max_staff" type="number" min={1} max={20} defaultValue={1} /></label>
              {staff.length > 0 && <fieldset className="span-2"><legend>Tildel medarbejdere</legend><div className="admin-checks">{staff.map((s) => <label key={s.id}><input type="checkbox" name="employees" value={s.id} /> {s.name}</label>)}</div></fieldset>}
              <label className="admin-check-row span-2"><input type="checkbox" name="is_open" defaultChecked /> Slå ubesatte pladser op som ledige vagter, som medarbejderne selv kan tage</label>
              <label className="span-2">Instruktioner<textarea name="notes" rows={3} placeholder="Hvad skal gøres, særlige ønsker…" /></label>
              <div className="admin-form-actions span-2"><button type="submit" className="admin-primary">Opret vagt(er)</button></div>
            </div>
          </form>
        )}

        {selected && (
          <form action={updateShift} className="admin-form" id="rediger">
            <div className="admin-form-title"><h2>{shiftName(selected)}</h2><Link href={`?uge=${week}`} aria-label="Luk"><X className="size-4" /></Link></div>
            <input type="hidden" name="id" value={selected.id} />
            <input type="hidden" name="uge" value={week} />
            {shiftAddress(selected) && <p className="admin-inline-form"><MapPin className="size-4" aria-hidden="true" /> <a href={mapsLink(shiftAddress(selected))} target="_blank" rel="noreferrer">{shiftAddress(selected)}</a></p>}
            {selected.employee_note && <p className="admin-job-notes is-employee">Medarbejderens note: {selected.employee_note}</p>}
            <div className="admin-form-grid">
              <label className="span-2">Titel<input name="title" defaultValue={selected.title ?? ""} /></label>
              <label>Dato<input name="date" type="date" defaultValue={selected.scheduled_start ? localDate(selected.scheduled_start) : ""} /></label>
              <div className="admin-form-row"><label>Fra<input name="start" type="time" defaultValue={localTime(selected.scheduled_start)} /></label><label>Til<input name="end" type="time" defaultValue={localTime(selected.scheduled_end)} /></label></div>
              <label>Status<select name="status" defaultValue={selected.status}>{Object.entries(statusLabels).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
              <label>Antal medarbejdere<input name="max_staff" type="number" min={1} max={20} defaultValue={selected.max_staff} /></label>
              {staff.length > 0 && <fieldset className="span-2"><legend><Users className="size-4 inline" aria-hidden="true" /> Medarbejdere på vagten</legend><div className="admin-checks">{staff.map((s) => <label key={s.id}><input type="checkbox" name="employees" value={s.id} defaultChecked={selected.employeeIds.includes(s.id)} /> {s.name}{checkedIn.has(`${selected.id}|${s.id}`) ? " · tjekket ind" : ""}</label>)}</div></fieldset>}
              <label className="admin-check-row span-2"><input type="checkbox" name="is_open" defaultChecked={selected.is_open} /> Ledige pladser kan tages af medarbejderne</label>
              <label className="span-2">Instruktioner<textarea name="notes" rows={3} defaultValue={selected.notes ?? ""} /></label>
              <div className="admin-form-actions span-2"><button type="submit" className="admin-primary">Gem vagt</button></div>
            </div>
          </form>
        )}
        {selected && (
          <form action={deleteShift} className="admin-inline-form admin-delete-row">
            <input type="hidden" name="id" value={selected.id} />
            <input type="hidden" name="uge" value={week} />
            <button type="submit" name="scope" value="one">Slet denne vagt</button>
            {selected.series_id && <button type="submit" name="scope" value="series">Slet denne og alle senere i serien</button>}
          </form>
        )}

        <div className="admin-week" role="grid" aria-label={`Vagtplan uge ${weekNumber(week)}`}>
          {days.map((day, i) => (
            <section key={day} className={`admin-week-day${day === today ? " is-today" : ""}`} role="gridcell">
              <header>
                <span>{weekdayNames[i]}</span>
                <strong>{Number(day.slice(8))}/{Number(day.slice(5, 7))}</strong>
                <Link href={`?uge=${week}&ny=1&dato=${day}`} aria-label={`Ny vagt ${day}`} className="admin-day-add">+</Link>
              </header>
              <div className="admin-week-list">
                {(byDay.get(day) ?? []).map((s) => <ShiftCard key={s.id} shift={s} names={names} week={week} checkedIn={checkedIn} />)}
              </div>
            </section>
          ))}
        </div>
        <p className="admin-legend"><span className="is-in">Navn</span> = tjekket ind nu · <span className="is-open">ledig</span> = kan tages af medarbejdere · <span className="is-missing">mangler</span> = ikke slået op</p>
      </div>
    </main>
  )
}
