"use server"

import { randomUUID } from "node:crypto"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { requireRoleAction } from "@/lib/auth-guard"
import { createAdminClient } from "@/lib/supabase/admin"
import { senderFor, sendAdminEmail } from "@/lib/backend/mail"

const back = "/dashboard/admin/indstillinger"
const text = (formData: FormData, key: string, max = 500) => String(formData.get(key) ?? "").trim().slice(0, max) || null
const url = (formData: FormData, key: string) => {
  const v = text(formData, key)
  if (!v) return null
  return /^https?:\/\//i.test(v) ? v : `https://${v}`
}
const done = (q: string) => redirect(`${back}?${q}`)

export async function saveMailSettings(formData: FormData) {
  await requireRoleAction(["admin"])
  const { error } = await createAdminClient()
    .from("email_settings")
    .upsert({
      id: 1,
      show_logo: formData.get("show_logo") === "on",
      tagline: text(formData, "tagline", 160),
      company_phone: text(formData, "company_phone", 40),
      company_email: text(formData, "company_email", 120),
      website: text(formData, "website", 120),
      address: text(formData, "address", 160),
      cvr: text(formData, "cvr", 20),
      facebook_url: url(formData, "facebook_url"),
      instagram_url: url(formData, "instagram_url"),
      linkedin_url: url(formData, "linkedin_url"),
      closing: text(formData, "closing", 80),
      disclaimer: text(formData, "disclaimer", 1000),
      default_banner_id: text(formData, "default_banner_id", 64) ?? "none",
      banner_position: formData.get("banner_position") === "top" ? "top" : "bottom",
      updated_at: new Date().toISOString(),
    })
  if (error) done(`fejl=${encodeURIComponent(`Indstillingerne blev ikke gemt: ${error.message}`)}`)
  revalidatePath(back)
  done("gemt=1")
}

export async function addBanner(formData: FormData) {
  await requireRoleAction(["admin"])
  const name = text(formData, "name", 80)
  if (!name) done(`fejl=${encodeURIComponent("Giv banneret et navn.")}`)
  const db = createAdminClient()
  let imageUrl = url(formData, "image_url")
  const file = formData.get("image") as File | null
  if (file && typeof file === "object" && file.size > 0) {
    if (file.size > 2 * 1024 * 1024) done(`fejl=${encodeURIComponent("Billedet må højst være 2 MB.")}`)
    if (!/^image\/(png|jpe?g|gif|webp)$/.test(file.type)) done(`fejl=${encodeURIComponent("Brug et PNG-, JPG-, GIF- eller WEBP-billede.")}`)
    const ext = file.type.split("/")[1].replace("jpeg", "jpg")
    const path = `banners/${randomUUID()}.${ext}`
    const { error: uploadError } = await db.storage.from("email-assets").upload(path, Buffer.from(await file.arrayBuffer()), { contentType: file.type, upsert: false })
    if (uploadError) done(`fejl=${encodeURIComponent(`Upload fejlede: ${uploadError.message}`)}`)
    imageUrl = db.storage.from("email-assets").getPublicUrl(path).data.publicUrl
  }
  if (!imageUrl) done(`fejl=${encodeURIComponent("Upload et billede eller indsæt et billedlink.")}`)
  const { error } = await db.from("email_banners").insert({ name, image_url: imageUrl, link_url: url(formData, "link_url"), alt_text: text(formData, "alt_text", 200) ?? name })
  if (error) done(`fejl=${encodeURIComponent(error.message)}`)
  revalidatePath(back)
  done("banner=1")
}

export async function toggleBanner(formData: FormData) {
  await requireRoleAction(["admin"])
  const id = text(formData, "id", 64)
  if (!id || id === "standard") return
  await createAdminClient().from("email_banners").update({ active: formData.get("active") === "true" }).eq("id", id)
  revalidatePath(back)
}

export async function deleteBanner(formData: FormData) {
  await requireRoleAction(["admin"])
  const id = text(formData, "id", 64)
  if (!id || id === "standard") return
  const db = createAdminClient()
  const { data: banner } = await db.from("email_banners").select("image_url").eq("id", id).maybeSingle()
  const marker = "/email-assets/"
  if (banner?.image_url?.includes(marker)) await db.storage.from("email-assets").remove([banner.image_url.split(marker)[1]])
  await db.from("email_banners").delete().eq("id", id)
  await db.from("email_settings").update({ default_banner_id: "standard" }).eq("default_banner_id", id)
  revalidatePath(back)
}

/** Sends a test mail to the signed-in admin with the current settings. */
export async function sendTestMail(formData: FormData) {
  const { user } = await requireRoleAction(["admin"])
  if (!user.email) done(`fejl=${encodeURIComponent("Din bruger har ingen email.")}`)
  try {
    await sendAdminEmail({
      to: user.email!,
      subject: "Test af mailsignatur – Success Cleaning",
      text: "Hej\n\nDette er en testmail, så du kan se signaturen og banneret, som kunderne ser dem.",
      sentBy: user.id,
      sender: await senderFor(user.id, user.email ?? null),
      bannerId: text(formData, "banner_id", 64) ?? undefined,
    })
  } catch (error) {
    done(`fejl=${encodeURIComponent(error instanceof Error ? error.message : "Testmailen blev ikke sendt")}`)
  }
  done(`test=${encodeURIComponent(user.email!)}`)
}
