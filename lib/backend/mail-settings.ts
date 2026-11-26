import { createAdminClient } from "@/lib/supabase/admin"

export const siteBase = "https://www.successcleaningaps.dk"

export type MailSettings = {
  show_logo: boolean
  tagline: string | null
  company_phone: string | null
  company_email: string | null
  website: string | null
  address: string | null
  cvr: string | null
  facebook_url: string | null
  instagram_url: string | null
  linkedin_url: string | null
  closing: string | null
  disclaimer: string | null
  default_banner_id: string | null
  banner_position: "top" | "bottom"
}

export type Banner = { id: string; name: string; image_url: string; link_url: string | null; alt_text: string | null; active: boolean }

/** Built-in banner shipped with the site, so emails have a banner before any is uploaded. */
export const builtInBanner: Banner = {
  id: "standard",
  name: "Standard – Få et gratis tilbud",
  image_url: `${siteBase}/images/email-banner-tilbud.png`,
  link_url: `${siteBase}/tilbud`,
  alt_text: "Success Cleaning – erhvervsrengøring i Midtjylland. Få et gratis tilbud.",
  active: true,
}

export const defaultSettings: MailSettings = {
  show_logo: true,
  tagline: "Professionel erhvervsrengøring i hele Midtjylland",
  company_phone: "+45 50 90 79 07",
  company_email: "info@successcleaningaps.dk",
  website: "successcleaningaps.dk",
  address: "Tingvejen 14N, 8600 Silkeborg",
  cvr: "45187608",
  facebook_url: null,
  instagram_url: null,
  linkedin_url: null,
  closing: "Med venlig hilsen",
  disclaimer: null,
  default_banner_id: "standard",
  banner_position: "bottom",
}

/** Settings from the database, or defaults if the table isn't there yet. */
export async function loadMailSettings(): Promise<{ settings: MailSettings; stored: boolean }> {
  try {
    const { data, error } = await createAdminClient().from("email_settings").select("*").eq("id", 1).maybeSingle()
    if (error || !data) return { settings: defaultSettings, stored: false }
    return { settings: { ...defaultSettings, ...Object.fromEntries(Object.entries(data).filter(([, v]) => v !== undefined)) } as MailSettings, stored: true }
  } catch {
    return { settings: defaultSettings, stored: false }
  }
}

/** Active banners (built-in first). */
export async function loadBanners(includeInactive = false): Promise<Banner[]> {
  try {
    let query = createAdminClient().from("email_banners").select("*").order("created_at", { ascending: false })
    if (!includeInactive) query = query.eq("active", true)
    const { data } = await query
    return [builtInBanner, ...((data ?? []) as Banner[])]
  } catch {
    return [builtInBanner]
  }
}

/** Resolve the banner to use: explicit choice ("none" = no banner) or the default. */
export async function resolveBanner(choice: string | null | undefined, settings: MailSettings): Promise<Banner | null> {
  const id = choice === undefined || choice === null || choice === "" ? settings.default_banner_id : choice
  if (!id || id === "none") return null
  if (id === "standard") return builtInBanner
  const banners = await loadBanners()
  return banners.find((b) => b.id === id) ?? null
}
