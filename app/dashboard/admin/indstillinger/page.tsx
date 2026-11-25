import { ImagePlus, Send, Trash2 } from "lucide-react"
import { requireRolePage } from "@/lib/auth-guard"
import { loadBanners, loadMailSettings } from "@/lib/backend/mail-settings"
import { renderHtml, senderFor } from "@/lib/backend/mail"
import { addBanner, deleteBanner, saveMailSettings, sendTestMail, toggleBanner } from "./actions"

export const dynamic = "force-dynamic"

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ gemt?: string; banner?: string; test?: string; fejl?: string }> }) {
  const { user } = await requireRolePage(["admin"], "/dashboard/admin/indstillinger")
  const sp = await searchParams
  const [{ settings, stored }, banners, me] = await Promise.all([loadMailSettings(), loadBanners(true), senderFor(user.id, user.email ?? null)])
  const defaultBanner = banners.find((b) => b.id === (settings.default_banner_id ?? "standard")) ?? null
  const preview = renderHtml(`Hej Maria\n\nTak for en god snak i dag. Hermed et par linjer, så du kan se, hvordan vores mails ser ud for kunderne.`, me, "", { settings, banner: settings.default_banner_id === "none" ? null : defaultBanner })

  return (
    <main className="admin-shell">
      <div className="admin-workspace admin-workspace-wide">
        <div className="admin-workspace-heading">
          <div><h1>Indstillinger · Mail og signatur</h1><p>Gælder alle mails fra admin: svar til kunder, nye mails og tilbud. Din personlige del (navn, titel, telefon) sætter du under Mail → “Min mailsignatur”.</p></div>
        </div>

        {sp.gemt && <p className="admin-notice is-ok" role="status">Indstillingerne er gemt.</p>}
        {sp.banner && <p className="admin-notice is-ok" role="status">Banneret er tilføjet.</p>}
        {sp.test && <p className="admin-notice is-ok" role="status">Testmail sendt til {sp.test}. Tjek indbakken (og evt. spam).</p>}
        {sp.fejl && <p className="admin-notice is-error" role="alert">{sp.fejl}</p>}
        {!stored && <p className="admin-notice">Standardindstillingerne bruges, indtil du gemmer første gang.</p>}

        <div className="admin-quote-layout">
          <div className="grid gap-4">
            <form action={saveMailSettings} className="admin-form">
              <h2>Signatur</h2>
              <div className="admin-form-grid">
                <label className="admin-check-row span-2"><input type="checkbox" name="show_logo" defaultChecked={settings.show_logo} /> Vis logo i signaturen</label>
                <label className="span-2">Slogan under navnet<input name="tagline" defaultValue={settings.tagline ?? ""} /></label>
                <label>Firmatelefon<input name="company_phone" defaultValue={settings.company_phone ?? ""} /></label>
                <label>Firma-email<input name="company_email" type="email" defaultValue={settings.company_email ?? ""} /></label>
                <label>Hjemmeside<input name="website" defaultValue={settings.website ?? ""} /></label>
                <label>CVR-nr.<input name="cvr" defaultValue={settings.cvr ?? ""} inputMode="numeric" /></label>
                <label className="span-2">Adresse<input name="address" defaultValue={settings.address ?? ""} /></label>
                <label>Afslutning<input name="closing" defaultValue={settings.closing ?? ""} placeholder="Med venlig hilsen" /></label>
                <span />
                <label>Facebook-link<input name="facebook_url" defaultValue={settings.facebook_url ?? ""} placeholder="facebook.com/…" /></label>
                <label>Instagram-link<input name="instagram_url" defaultValue={settings.instagram_url ?? ""} placeholder="instagram.com/…" /></label>
                <label>LinkedIn-link<input name="linkedin_url" defaultValue={settings.linkedin_url ?? ""} placeholder="linkedin.com/company/…" /></label>
                <span />
                <label className="span-2">Lille tekst nederst (fx fortrolighed)<textarea name="disclaimer" rows={2} defaultValue={settings.disclaimer ?? ""} /></label>
              </div>
              <h2>Banner</h2>
              <div className="admin-form-grid">
                <label>Standardbanner
                  <select name="default_banner_id" defaultValue={settings.default_banner_id ?? "standard"}>
                    <option value="none">Intet banner</option>
                    {banners.filter((b) => b.active).map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                  </select>
                </label>
                <label>Placering
                  <select name="banner_position" defaultValue={settings.banner_position}>
                    <option value="bottom">Under signaturen</option>
                    <option value="top">Øverst i mailen</option>
                  </select>
                </label>
                <p className="admin-form-hint span-2">Du kan altid vælge et andet banner – eller intet – når du sender en mail eller et tilbud.</p>
                <div className="admin-form-actions span-2"><button type="submit" className="admin-primary">Gem indstillinger</button></div>
              </div>
            </form>

            <details className="admin-form" open={banners.length <= 1}>
              <summary><ImagePlus className="size-4" aria-hidden="true" /> Tilføj banner</summary>
              <form action={addBanner} className="admin-form-grid">
                <label className="span-2">Navn *<input name="name" required placeholder="Fx Julekampagne 2026" /></label>
                <label className="span-2">Billede (PNG/JPG, maks 2 MB, gerne 1200 × 360 px)<input name="image" type="file" accept="image/png,image/jpeg,image/gif,image/webp" /></label>
                <label className="span-2">…eller link til et billede<input name="image_url" placeholder="https://…" /></label>
                <label>Link ved klik<input name="link_url" placeholder="successcleaningaps.dk/tilbud" /></label>
                <label>Alternativ tekst<input name="alt_text" placeholder="Beskriv billedet kort" /></label>
                <div className="admin-form-actions span-2"><button type="submit" className="admin-primary">Tilføj banner</button></div>
              </form>
            </details>

            <section className="admin-form">
              <h2>Bannere</h2>
              <div className="adm-banner-list">
                {banners.map((b) => (
                  <article key={b.id} className={`adm-banner${b.active ? "" : " is-off"}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={b.image_url} alt={b.alt_text ?? b.name} loading="lazy" />
                    <div>
                      <strong>{b.name}{b.id === settings.default_banner_id ? " · standard" : ""}</strong>
                      {b.link_url && <small>Linker til {b.link_url.replace(/^https?:\/\//, "")}</small>}
                    </div>
                    {b.id !== "standard" && (
                      <div className="admin-inline-form">
                        <form action={toggleBanner}><input type="hidden" name="id" value={b.id} /><input type="hidden" name="active" value={String(!b.active)} /><button type="submit">{b.active ? "Skjul" : "Vis"}</button></form>
                        <form action={deleteBanner}><input type="hidden" name="id" value={b.id} /><button type="submit" aria-label={`Slet ${b.name}`}><Trash2 className="size-4" /></button></form>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>

            <form action={sendTestMail} className="admin-form">
              <h2>Test</h2>
              <div className="admin-form-grid">
                <label>Banner i testmailen
                  <select name="banner_id" defaultValue={settings.default_banner_id ?? "standard"}>
                    <option value="none">Intet banner</option>
                    {banners.filter((b) => b.active).map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                  </select>
                </label>
                <div className="admin-form-actions"><button type="submit" className="admin-primary"><Send className="size-4" /> Send testmail til {user.email}</button></div>
              </div>
            </form>
          </div>

          <aside className="admin-quote-preview" aria-label="Forhåndsvisning af mail">
            <p className="admin-eyebrow">Forhåndsvisning (gemte indstillinger)</p>
            <iframe title="Forhåndsvisning af mail" srcDoc={preview} className="adm-mail-preview" sandbox="" />
          </aside>
        </div>
      </div>
    </main>
  )
}
