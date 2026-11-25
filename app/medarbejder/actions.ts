"use server"

import { revalidatePath } from "next/cache"
import { requireRoleAction } from "@/lib/auth-guard"
import { createAdminClient } from "@/lib/supabase/admin"

/** Lets an employee start/complete a job they are assigned to and leave a note. */
export async function updateMyJob(formData: FormData) {
  const { user, role } = await requireRoleAction(["employee", "admin"])
  const jobId = String(formData.get("id") ?? "")
  const status = String(formData.get("status") ?? "")
  const note = String(formData.get("note") ?? "").trim().slice(0, 2000)
  if (!jobId || !["scheduled", "in_progress", "completed"].includes(status)) return

  const db = createAdminClient()
  if (role !== "admin") {
    const { data: assignment } = await db.from("job_assignments").select("job_id").eq("job_id", jobId).eq("employee_id", user.id).maybeSingle()
    if (!assignment) throw new Error("Opgaven er ikke tildelt dig")
  }
  await db
    .from("jobs")
    .update({
      status,
      ...(note ? { employee_note: note } : {}),
      completed_at: status === "completed" ? new Date().toISOString() : null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", jobId)
  revalidatePath("/medarbejder")
  revalidatePath("/dashboard/admin/opgaver")
}
