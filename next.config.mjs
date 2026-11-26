import { dirname } from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = dirname(fileURLToPath(import.meta.url))

// Known/likely paths on the old site 1-2-3-rent.dk → closest page here.
// Extend this list with the real URLs from the old site (Search Console / old sitemap).
const oldSitePaths = [
  ["/erhvervsrengoering", "/services/erhvervsrengoering"],
  ["/erhvervsrengoring", "/services/erhvervsrengoering"],
  ["/kontorrengoering", "/services/kontorrengoering"],
  ["/kontorrengoring", "/services/kontorrengoering"],
  ["/trappevask", "/services/trappevask"],
  ["/vinduespolering", "/services/vinduespolering"],
  ["/vinduespudsning", "/services/vinduespolering"],
  ["/hovedrengoering", "/services/hovedrengoering"],
  ["/hovedrengoring", "/services/hovedrengoering"],
  ["/flytterengoering", "/services/flytterengoering"],
  ["/flytterengoring", "/services/flytterengoering"],
  ["/ejendomsservice", "/services/ejendomsservice"],
  ["/industrirengoering", "/services/industrirengoering"],
  ["/priser", "/priser"],
  ["/kontakt", "/kontakt"],
  ["/om-os", "/om-os"],
  ["/faq", "/faq"],
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Banner uploads in admin (max 2 MB image)
    serverActions: { bodySizeLimit: "3mb" },
  },
  turbopack: {
    root: __dirname,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  async redirects() {
    return [
      // Midtjylland is covered by the hub page
      { source: "/erhvervsrengoering/midtjylland", destination: "/rengoering-midtjylland", permanent: true },
      { source: "/erhvervsrengoring/midtjylland", destination: "/rengoering-midtjylland", permanent: true },
      // Common misspelling (single "e") and the bare city-folder
      { source: "/erhvervsrengoring/:by", destination: "/erhvervsrengoering/:by", permanent: true },
      // Hyphenated city URLs (e.g. /erhvervsrengoering-silkeborg) → canonical city pages
      { source: "/erhvervsrengoering-:by", destination: "/erhvervsrengoering/:by", permanent: true },
      { source: "/erhvervsrengoring-:by", destination: "/erhvervsrengoering/:by", permanent: true },
      // Old domain 1-2-3-rent.dk (works once the domain is added to this Vercel project)
      ...["1-2-3-rent.dk", "www.1-2-3-rent.dk"].flatMap((host) => [
        ...oldSitePaths.map(([source, destination]) => ({ source, has: [{ type: "host", value: host }], destination: `https://www.successcleaningaps.dk${destination}`, permanent: true })),
        { source: "/:path*", has: [{ type: "host", value: host }], destination: "https://www.successcleaningaps.dk/", permanent: true },
      ]),
      { source: "/erhvervsrengoering", destination: "/services/erhvervsrengoering", permanent: true },
      { source: "/erhvervsrengoring", destination: "/services/erhvervsrengoering", permanent: true },
    ]
  },
  images: {
    // Serve resized AVIF/WebP instead of the original multi-MB PNGs
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
}

export default nextConfig
