import { dirname } from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = dirname(fileURLToPath(import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Banner uploads in admin (max 2 MB image)
    serverActions: { bodySizeLimit: "3mb" },
    // Inline CSS in the HTML so stylesheets don't block first render (PageSpeed: render-blocking requests)
    inlineCss: true,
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
