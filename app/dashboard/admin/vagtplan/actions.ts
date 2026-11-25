"use server"

import { randomUUID } from "node:crypto"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { requireRoleAction } from "@/lib/auth-guard"
import { createAdminClient } from "@/lib/supabase/admin"
import { addDays, copenhagenToIso, mondayOf } from "@/lib/time"

const text = (formData: FormData, key: string) => String(formData.get(key) ?? "").trim()
const statuses = ["scheduled", "in_progress", "completed", "cancelled"]

function refresh() {
  revalidatePath("/dashboard/admin", "layout")
  revalidatePath("/medarbejder")
}

export async function createShifts(formData: FormData) {
  await requireRoleAction(["admin"])
  const week = text(formData, "uge")
  const back = `/dashboard/admin/vagtplan${week ? `?uge=${week}` : ""}`
  const fail = (message: string) => redirect(`${back}${week ? "&" : "?"}fejl=${encodeURIComponent(message)}`)

  const date = text(formData, "date")
  const start = text(formData, "start")
  const end = text(formData, "end")
  const locationId = text(formData, "location_id")
  const address = text(formData, "address")
  if (!date || !start) fail("Vælg dato og starttidspunkt.")
  if (!locationId && !address) fail("Vælg et sted eller skriv en adresse.")

  const weekdays = formData.getAll("weekdays").map(Number).filter((n) => n >= 0 && n <= 6)
  const repeatWeeks = Math.min(52, Math.max(1, Number(text(formData, "weeks")) || 1))
  const monday = mondayOf(date)
  const days: string[] = []
  for (let w = 0; w < repeatWeeks; w++) {
    if (weekdays.length) for (const wd of weekdays) days.push(addDays(monday, w * 7 + wd))
    else days.push(addDays(date, w * 7))
  }
  const firstDay = date
  const dates = [...new Set(days)].filter((d) => d >= firstDay).sort()
  if (!dates.length) fail("Ingen datoer at oprette – tjek ugedage og dato.")
  if (dates.length > 400) fail("For mange vagter på én gang (maks 400).")

  const db = createAdminClient()
  let locationName: string | null = null
  if (locationId) {
    const { data: loc } = await db.from("locations").select("name, address").eq("id", locationId).maybeSingle()
    locationName = loc?.name ?? null
  }
  const seriesId = dates.length > 1 ? randomUUID() : null
  const employees = formData.getAll("employees").map(String).filter(Boolean)
  const maxStaff = Math.min(20, Math.max(1, Number(text(formData, "max_staff")) || Math.max(1, employees.length)))
  const isOpen = text(formData, "is_open") === "on" && employees.length < maxStaff

  const rows = dates.map((d) => {
    const startIso = copenhagenToIso(d, start)
    let endIso = end ? copenhagenToIso(d, end) : null
    if (startIso && endIso && endIso <= startIso) endIso = copenhagenToIso(addDays(d, 1), end) // night shift over midnight
    return {
      title: text(formData, "title") || locationName,
      location_id: locationId || null,
      address: locationId ? null : address,
      customer_name: locationName,
      notes: text(formData, "notes") || null,
      scheduled_start: startIso,
      scheduled_end: endIso,
      status: "scheduled",
      is_open: isOpen,
      max_staff: maxStaff,
      series_id: seriesId,
    }
  })
  const { data: created, error } = await db.from("jobs").insert(rows).select("id")
  if (error || !created) fail(`Vagterne blev ikke oprettet: ${error?.message ?? "ukendt fejl"}`)
  if (employees.length) {
    const { error: assignError } = await db.from("job_assignments").insert(created!.flatMap((job) => employees.map((employee_id) => ({ job_id: job.id, employee_id }))))
    if (assignError) fail(`Vagterne er oprettet, men tildeling fejlede: ${assignError.message}`)
  }
  refresh()
  redirect(`/dashboard/admin/vagtplan?uge=${mondayOf(date)}&oprettet=${created!.length}`)
}

export async function updateShift(formData: FormData) {
  await requireRoleAction(["admin"])
  const id = text(formData, "id")
  const week = text(formData, "uge")
  if (!id) return
  const db = createAdminClient()
  const employees = formData.getAll("employees").map(String).filter(Boolean)
  const maxStaff = Math.min(20, Math.max(1, Number(text(formData, "max_staff")) || 1))
  const status = text(formData, "status")
  const date = text(formData, "date")
  const start = text(formData, "start")
  const end = text(formData, "end")

  const update: Record<string, unknown> = {
    title: text(formData, "title") || null,
    notes: text(formData, "notes") || null,
    max_staff: maxStaff,
    is_open: text(formData, "is_open") === "on" && employees.length < maxStaff,
    updated_at: new Date().toISOString(),
  }
  if (statuses.includes(status)) {
    update.status = status
    update.completed_at = status === "completed" ? new Date().toISOString() : null
  }
  if (date && start) {
    update.scheduled_start = copenhagenToIso(date, start)
    let endIso = end ? copenhagenToIso(date, end) : null
    if (endIso && update.scheduled_start && endIso <= (update.scheduled_start as string)) endIso = copenhagenToIso(addDays(date, 1), end)
    update.scheduled_end = endIso
  }
  const { error } = await db.from("jobs").update(update).eq("id", id)
  if (error) redirect(`/dashboard/admin/vagtplan?uge=${week}&vagt=${id}&fejl=${encodeURIComponent(error.message)}`)
  await db.from("job_assignments").delete().eq("job_id", id)
  if (employees.length) await db.from("job_assignments").insert(employees.map((employee_id) => ({ job_id: id, employee_id })))
  refresh()
  redirect(`/dashboard/admin/vagtplan?uge=${week}&gemt=1`)
}

export async function deleteShift(formData: FormData) {
  await requireRoleAction(["admin"])
  const id = text(formData, "id")
  const week = text(formData, "uge")
  const scope = text(formData, "scope")
  if (!id) return
  const db = createAdminClient()
  const { data: job } = await db.from("jobs").select("series_id, scheduled_start").eq("id", id).maybeSingle()
  let ids = [id]
  if (scope === "series" && job?.series_id) {
    const { data: future } = await db.from("jobs").select("id").eq("series_id", job.series_id).gte("scheduled_start", job.scheduled_start)
    ids = (future ?? []).map((j) => String(j.id))
  }
  await db.from("job_assignments").delete().in("job_id", ids)
  await db.from("time_entries").update({ job_id: null }).in("job_id", ids)
  await db.from("jobs").delete().in("id", ids)
  refresh()
  redirect(`/dashboard/admin/vagtplan?uge=${week}&slettet=${ids.length}`)
}
