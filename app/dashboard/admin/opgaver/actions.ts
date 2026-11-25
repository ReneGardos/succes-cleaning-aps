"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { requireRoleAction } from "@/lib/auth-guard"
import { createAdminClient } from "@/lib/supabase/admin"
import { copenhagenToIso } from "@/lib/time"

const statuses = ["scheduled", "in_progress", "completed", "cancelled"]
const back = "/dashboard/admin/opgaver"

function refresh() {
  revalidatePath("/dashboard/admin", "layout")
  revalidatePath("/medarbejder")
}

export async function createJob(formData: FormData) {
  await requireRoleAction(["admin"])
  const title = String(formData.get("title") ?? "").trim()
  const address = String(formData.get("address") ?? "").trim()
  const date = String(formData.get("date") ?? "")
  if (!title || !address || !date) redirect(`${back}?fejl=${encodeURIComponent("Udfyld opgave, adresse og dato.")}`)

  const start = copenhagenToIso(date, String(formData.get("start") ?? "08:00"))
  const endTime = String(formData.get("end") ?? "")
  const end = endTime ? copenhagenToIso(date, endTime) : null
  const db = createAdminClient()
  const { data: job, error } = await db
    .from("jobs")
    .insert({
      title,
      address,
      customer_name: String(formData.get("customer_name") ?? "").trim() || null,
      notes: String(formData.get("notes") ?? "").trim() || null,
      scheduled_start: start,
      scheduled_end: end,
      status: "scheduled",
    })
    .select("id")
    .single()
  if (error || !job) redirect(`${back}?fejl=${encodeURIComponent(`Opgaven blev ikke oprettet: ${error?.message ?? "ukendt fejl"}`)}`)

  const employees = formData.getAll("employees").map(String).filter(Boolean)
  if (employees.length) {
    const { error: assignError } = await db.from("job_assignments").insert(employees.map((employee_id) => ({ job_id: job.id, employee_id })))
    if (assignError) redirect(`${back}?fejl=${encodeURIComponent(`Opgaven er oprettet, men medarbejdere blev ikke tildelt: ${assignError.message}`)}`)
  }
  refresh()
  redirect(`${back}?oprettet=1`)
}

export async function updateJobStatus(formData: FormData) {
  await requireRoleAction(["admin"])
  const id = String(formData.get("id") ?? "")
  const status = String(formData.get("status") ?? "")
  if (!id || !statuses.includes(status)) return
  await createAdminClient()
    .from("jobs")
    .update({ status, updated_at: new Date().toISOString(), completed_at: status === "completed" ? new Date().toISOString() : null })
    .eq("id", id)
  refresh()
}

export async function setAssignments(formData: FormData) {
  await requireRoleAction(["admin"])
  const jobId = String(formData.get("id") ?? "")
  if (!jobId) return
  const employees = formData.getAll("employees").map(String).filter(Boolean)
  const db = createAdminClient()
  await db.from("job_assignments").delete().eq("job_id", jobId)
  if (employees.length) await db.from("job_assignments").insert(employees.map((employee_id) => ({ job_id: jobId, employee_id })))
  refresh()
}

export async function deleteJob(formData: FormData) {
  await requireRoleAction(["admin"])
  const id = String(formData.get("id") ?? "")
  if (!id) return
  const db = createAdminClient()
  await db.from("job_assignments").delete().eq("job_id", id)
  await db.from("jobs").delete().eq("id", id)
  refresh()
}
