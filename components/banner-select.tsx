import { loadBanners, loadMailSettings } from "@/lib/backend/mail-settings"

/** Banner picker for mail forms; defaults to the configured standard banner. */
export default async function BannerSelect() {
  const [{ settings }, banners] = await Promise.all([loadMailSettings(), loadBanners()])
  return (
    <label>Banner i mailen
      <select name="banner_id" defaultValue={settings.default_banner_id ?? "standard"}>
        <option value="none">Intet banner</option>
        {banners.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
      </select>
    </label>
  )
}
