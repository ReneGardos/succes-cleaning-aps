import type { MetadataRoute } from "next"
import { activeServices } from "@/lib/site-data"
import { cities, siteUrl } from "@/lib/local-seo"
import { articles } from "@/lib/articles"

// Public, indexable pages. Duplicates (/om-os/kvalitet, /kvalitet/miljo-og-ansvar,
// /medarbejdere) and noindex pages (/nyheder, private areas) are left out on purpose.
const staticRoutes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/rengoering-midtjylland", priority: 0.9 },
  { path: "/services", priority: 0.9 },
  { path: "/tilbud", priority: 0.9 },
  { path: "/kontakt", priority: 0.9 },
  { path: "/priser", priority: 0.8 },
  { path: "/prisberegner", priority: 0.8 },
  { path: "/brancher", priority: 0.7 },
  { path: "/erhvervskunde", priority: 0.7 },
  { path: "/cases", priority: 0.6 },
  { path: "/referencer", priority: 0.6 },
  { path: "/faq", priority: 0.6 },
  { path: "/om-os", priority: 0.6 },
  { path: "/om-os/vores-historie", priority: 0.4 },
  { path: "/om-os/vores-vision", priority: 0.4 },
  { path: "/om-os/vores-vaerdier", priority: 0.4 },
  { path: "/om-os/vores-team", priority: 0.4 },
  { path: "/om-os/medarbejdere", priority: 0.4 },
  { path: "/saadan-arbejder-vi", priority: 0.6 },
  { path: "/saadan-arbejder-vi/planlaegning", priority: 0.5 },
  { path: "/saadan-arbejder-vi/opstart", priority: 0.5 },
  { path: "/saadan-arbejder-vi/opfoelgning", priority: 0.5 },
  { path: "/saadan-arbejder-vi/rengoeringsaftaler", priority: 0.5 },
  { path: "/kvalitet", priority: 0.5 },
  { path: "/kvalitet/arbejdsmetoder", priority: 0.4 },
  { path: "/kvalitet/kvalitetskontrol", priority: 0.4 },
  { path: "/kundetilfredshed", priority: 0.4 },
  { path: "/miljo-og-ansvar", priority: 0.5 },
  { path: "/miljo-og-ansvar/miljoepolitik", priority: 0.4 },
  { path: "/miljo-og-ansvar/socialt-ansvar", priority: 0.4 },
  { path: "/miljo-og-ansvar/medarbejdertrivsel", priority: 0.4 },
  { path: "/baeredygtighed", priority: 0.4 },
  { path: "/viden", priority: 0.5 },
  { path: "/viden/rengoeringsguides", priority: 0.5 },
  { path: "/karriere", priority: 0.5 },
  { path: "/karriere/ledige-stillinger", priority: 0.5 },
  { path: "/karriere/fuldtidsjob", priority: 0.4 },
  { path: "/karriere/deltidsjob", priority: 0.4 },
  { path: "/karriere/uopfordret-ansoegning", priority: 0.4 },
  { path: "/privatlivspolitik", priority: 0.2 },
  { path: "/cookiepolitik", priority: 0.2 },
]

const industrySlugs = ["kontorer", "butikker", "industri", "lager-logistik", "institutioner", "ejendomme"]

export default function sitemap(): MetadataRoute.Sitemap {
  const entries = [
    ...staticRoutes,
    ...activeServices.map((s) => ({ path: `/services/${s.slug}`, priority: 0.9 })),
    ...cities.map((c) => ({ path: `/erhvervsrengoering/${c.slug}`, priority: 0.8 })),
    ...industrySlugs.map((s) => ({ path: `/brancher/${s}`, priority: 0.7 })),
    ...articles.map((a) => ({ path: `/viden/${a.slug}`, priority: 0.6 })),
  ]
  return entries.map(({ path, priority }) => ({
    url: path === "/" ? siteUrl : `${siteUrl}${path}`,
    changeFrequency: "monthly" as const,
    priority,
  }))
}
