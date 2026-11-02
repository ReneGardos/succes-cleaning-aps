import type { MetadataRoute } from "next"
import { activeServices } from "@/lib/site-data"
import { cities, siteUrl } from "@/lib/local-seo"

const staticRoutes = [
  "/", "/services", "/brancher", "/om-os", "/om-os/vores-vaerdier", "/om-os/vores-team", "/saadan-arbejder-vi",
  "/saadan-arbejder-vi/planlaegning", "/saadan-arbejder-vi/opstart", "/saadan-arbejder-vi/opfoelgning", "/saadan-arbejder-vi/rengoeringsaftaler",
  "/kvalitet", "/miljo-og-ansvar", "/karriere", "/karriere/ledige-stillinger", "/karriere/uopfordret-ansoegning",
  "/kontakt", "/tilbud", "/faq", "/viden", "/privatlivspolitik", "/cookiepolitik",
]
const industryRoutes = ["kontorer", "butikker", "industri", "lager-logistik", "institutioner", "ejendomme"].map((s) => `/brancher/${s}`)

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: { url: string; priority: number }[] = [
    ...staticRoutes.map((r) => ({ url: r, priority: r === "/" ? 1 : 0.6 })),
    ...activeServices.map((s) => ({ url: `/services/${s.slug}`, priority: 0.9 })),
    ...cities.map((c) => ({ url: `/erhvervsrengoering/${c.slug}`, priority: 0.8 })),
    ...industryRoutes.map((r) => ({ url: r, priority: 0.7 })),
  ]
  return entries.map(({ url, priority }) => ({ url: `${siteUrl}${url}`, changeFrequency: "monthly", priority }))
}
