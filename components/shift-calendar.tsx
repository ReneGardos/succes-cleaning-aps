"use client"

import Link from "next/link"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { CalendarPlus, X } from "lucide-react"
import { createShifts } from "@/app/dashboard/admin/vagtplan/actions"
import { expandDates, MAX_OCCURRENCES, repeatOptions, weekdayOrdinal, type RepeatRule } from "@/lib/recurrence"

export type CalendarDay = { date: string; inMonth: boolean; isToday: boolean }
export type CalendarShift = { id: string; time: string; name: string; status: string; people: { name: string; in: boolean }[]; missing: number; isOpen: boolean }

type Props = {
  days: CalendarDay[]
  shifts: Record<string, CalendarShift[]>
  view: "month" | "week"
  editHref: string
  back: string
  locations: { id: string; name: string }[]
  staff: { id: string; name: string }[]
  initialSelected?: string[]
  today: string
}

const weekdayNames = ["Man", "Tir", "Ons", "Tor", "Fre", "Lør", "Søn"]
const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("da-DK", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" })
const addMonths = (d: string, n: number) => { const x = new Date(`${d}T12:00:00Z`); x.setUTCMonth(x.getUTCMonth() + n); return x.toISOString().slice(0, 10) }

export default function ShiftCalendar({ days, shifts, view, editHref, back, locations, staff, initialSelected = [], today }: Props) {
  const [selected, setSelected] = useState<Set<string>>(() => new Set(initialSelected))
  const drag = useRef<{ anchor: string; mode: "add" | "remove"; base: Set<string>; moved: boolean } | null>(null)
  const order = useMemo(() => days.map((d) => d.date), [days])
  const [rule, setRule] = useState<RepeatRule>("none")
  const sortedSelected = useMemo(() => [...selected].sort(), [selected])
  const [until, setUntil] = useState(() => addMonths(initialSelected[0] ?? today, 3))
  const [locationId, setLocationId] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const count = useMemo(() => (sortedSelected.length ? expandDates(sortedSelected, rule, until).length : 0), [sortedSelected, rule, until])

  const applyRange = useCallback((to: string) => {
    const d = drag.current
    if (!d) return
    const [a, b] = [order.indexOf(d.anchor), order.indexOf(to)].sort((x, y) => x - y)
    const next = new Set(d.base)
    for (const day of order.slice(a, b + 1)) d.mode === "add" ? next.add(day) : next.delete(day)
    setSelected(next)
  }, [order])

  useEffect(() => {
    const end = () => { drag.current = null }
    window.addEventListener("pointerup", end)
    window.addEventListener("pointercancel", end)
    return () => { window.removeEventListener("pointerup", end); window.removeEventListener("pointercancel", end) }
  }, [])

  const lastPointer = useRef<string>("mouse")

  function toggle(date: string) {
    setSelected((s) => { const n = new Set(s); n.has(date) ? n.delete(date) : n.add(date); return n })
  }

  function onPointerDown(e: React.PointerEvent, date: string) {
    lastPointer.current = e.pointerType
    if ((e.target as HTMLElement).closest("a,button")) return
    if (e.pointerType === "touch") return // touch: tap toggles (onClick), so scrolling still works
    e.preventDefault()
    const keep = e.ctrlKey || e.metaKey || e.shiftKey || selected.size > 0
    const base = keep ? new Set(selected) : new Set<string>()
    drag.current = { anchor: date, mode: selected.has(date) ? "remove" : "add", base, moved: false }
    applyRange(date)
  }

  function onPointerEnter(date: string) {
    if (!drag.current) return
    drag.current.moved = true
    applyRange(date)
  }

  function onKey(e: React.KeyboardEvent, date: string) {
    if (e.key !== "Enter" && e.key !== " ") return
    e.preventDefault()
    toggle(date)
  }

  const ruleHint = rule === "monthly_weekday" && sortedSelected[0] ? ` – fx ${weekdayOrdinal(sortedSelected[0])} hver måned` : ""

  return (
    <div className="cal-wrap">
      <p className="cal-help">Klik på en dag for at vælge den – <strong>træk</strong> med musen hen over flere dage for at vælge en periode (på mobil: tryk på dagene). Klik igen for at fravælge.</p>
      <div className={`cal-grid cal-${view}`} role="grid" aria-label="Vagtkalender" aria-multiselectable="true">
        {weekdayNames.map((n) => <div key={n} className="cal-head" role="columnheader">{n}</div>)}
        {days.map((d) => {
          const isSel = selected.has(d.date)
          const list = shifts[d.date] ?? []
          const max = view === "month" ? 3 : 20
          return (
            <div
              key={d.date}
              role="gridcell"
              tabIndex={0}
              aria-selected={isSel}
              aria-label={`${fmt(d.date)}, ${list.length} vagter${isSel ? ", valgt" : ""}`}
              className={`cal-day${d.inMonth ? "" : " is-out"}${d.isToday ? " is-today" : ""}${isSel ? " is-selected" : ""}${d.date < today ? " is-past" : ""}`}
              onPointerDown={(e) => onPointerDown(e, d.date)}
              onPointerEnter={() => onPointerEnter(d.date)}
              onKeyDown={(e) => onKey(e, d.date)}
              onClick={(e) => { if (lastPointer.current === "touch" && !(e.target as HTMLElement).closest("a,button")) toggle(d.date) }}
            >
              <span className="cal-date">{Number(d.date.slice(8))}{view === "week" && <small> {fmt(d.date).split(" ").slice(1).join(" ")}</small>}</span>
              <div className="cal-shifts">
                {list.slice(0, max).map((s) => (
                  <Link key={s.id} href={`${editHref}${s.id}#rediger`} scroll={false} className={`cal-shift status-${s.status}${s.missing ? (s.isOpen ? " is-open" : " is-missing") : ""}`} title={`${s.time} ${s.name}`}>
                    <b>{s.time}</b> {s.name}
                    {view === "week" && <span className="cal-people">{s.people.map((p) => <i key={p.name} className={p.in ? "is-in" : ""}>{p.name}</i>)}{s.missing > 0 && <i className={s.isOpen ? "is-open" : "is-missing"}>{s.isOpen ? `${s.missing} ledig` : `mangler ${s.missing}`}</i>}</span>}
                  </Link>
                ))}
                {list.length > max && <span className="cal-more">+{list.length - max} flere</span>}
              </div>
            </div>
          )
        })}
      </div>

      {selected.size > 0 && (
        <form action={createShifts} onSubmit={() => setSubmitting(true)} className="cal-panel admin-form" aria-label="Opret vagter">
          <div className="admin-form-title">
            <h2><CalendarPlus className="size-4 inline" aria-hidden="true" /> {selected.size} dag{selected.size === 1 ? "" : "e"} valgt</h2>
            <button type="button" onClick={() => setSelected(new Set())} aria-label="Ryd valg" className="cal-clear"><X className="size-4" /> Ryd</button>
          </div>
          <p className="cal-chosen">{sortedSelected.slice(0, 12).map(fmt).join(" · ")}{sortedSelected.length > 12 ? ` · +${sortedSelected.length - 12}` : ""}</p>
          {sortedSelected.map((d) => <input key={d} type="hidden" name="dates" value={d} />)}
          <input type="hidden" name="back" value={back} />
          <div className="admin-form-grid">
            <label>Sted
              <select name="location_id" value={locationId} onChange={(e) => setLocationId(e.target.value)}>
                <option value="">– Anden adresse –</option>
                {locations.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
              </select>
            </label>
            {!locationId ? <label>Adresse *<input name="address" required placeholder="Vejnavn 1, 8600 Silkeborg" /></label> : <label>Titel (valgfri)<input name="title" placeholder="Fx Daglig rengøring" /></label>}
            {!locationId && <label className="span-2">Titel (valgfri)<input name="title" placeholder="Fx Daglig rengøring" /></label>}
            <div className="admin-form-row"><label>Fra *<input name="start" type="time" required defaultValue="07:00" /></label><label>Til<input name="end" type="time" defaultValue="10:00" /></label></div>
            <label>Antal medarbejdere<input name="max_staff" type="number" min={1} max={20} defaultValue={1} /></label>
            <label>Gentagelse
              <select name="repeat" value={rule} onChange={(e) => setRule(e.target.value as RepeatRule)}>
                {repeatOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </label>
            {rule !== "none" ? <label>Gentag indtil<input name="until" type="date" required value={until} min={sortedSelected[0]} onChange={(e) => setUntil(e.target.value)} /></label> : <span />}
            {staff.length > 0 && <fieldset className="span-2"><legend>Tildel medarbejdere</legend><div className="admin-checks">{staff.map((s) => <label key={s.id}><input type="checkbox" name="employees" value={s.id} /> {s.name}</label>)}</div></fieldset>}
            <label className="admin-check-row span-2"><input type="checkbox" name="is_open" defaultChecked /> Slå ubesatte pladser op som ledige vagter, medarbejderne selv kan tage</label>
            <label className="span-2">Instruktioner<textarea name="notes" rows={2} placeholder="Hvad skal gøres, særlige ønsker…" /></label>
            <div className="admin-form-actions span-2">
              <button type="submit" className="admin-primary" disabled={submitting || count === 0 || count >= MAX_OCCURRENCES}>{submitting ? "Opretter…" : `Opret ${count} vagt${count === 1 ? "" : "er"}`}</button>
              <small className="cal-count">{rule === "none" ? "Kun de valgte dage" : `${repeatOptions.find((o) => o.value === rule)?.label}${ruleHint} indtil ${fmt(until)}`}{count >= MAX_OCCURRENCES ? ` – for mange (maks ${MAX_OCCURRENCES})` : ""}</small>
            </div>
          </div>
        </form>
      )}
    </div>
  )
}
