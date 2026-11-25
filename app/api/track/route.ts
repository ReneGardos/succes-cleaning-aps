import { createHash } from "node:crypto"
import { NextRequest, NextResponse } from "next/server"
import { createAdminClient } from "@/lib/supabase/admin"

export const runtime = "nodejs"

const botPattern = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|vercel/i

function referrerHost(referrer: string, ownHost: string | null) {
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, "")
    if (!host || (ownHost && host === ownHost.replace(/^www\./, ""))) return null
    return host
  } catch {
    return null
  }
}

export async function POST(request: NextRequest) {
  const userAgent = request.headers.get("user-agent") ?? ""
  if (!userAgent || botPattern.test(userAgent)) return new NextResponse(null, { status: 204 })

  const body = (await request.json().catch(() => null)) as { path?: string; referrer?: string; utm?: string; width?: number } | null
  const path = typeof body?.path === "string" ? body.path.slice(0, 300) : ""
  if (!path.startsWith("/")) return new NextResponse(null, { status: 204 })

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? ""
  const day = new Date().toISOString().slice(0, 10)
  // Daily-rotating hash: counts unique visitors per day without cookies or storing the IP.
  const salt = process.env.ANALYTICS_SALT ?? process.env.SUPABASE_JWT_SECRET ?? "success-cleaning"
  const visitorHash = createHash("sha256").update(`${day}|${ip}|${userAgent}|${salt}`).digest("hex").slice(0, 32)
  const width = Number(body?.width) || 0
  const city = request.headers.get("x-vercel-ip-city")

  try {
    await createAdminClient().from("page_views").insert({
      path,
      referrer_host: referrerHost(String(body?.referrer ?? ""), request.headers.get("host")),
      utm_source: body?.utm ? String(body.utm).slice(0, 80) : null,
      device: width && width < 768 ? "mobil" : width && width < 1100 ? "tablet" : "computer",
      country: request.headers.get("x-vercel-ip-country"),
      city: city ? decodeURIComponent(city) : null,
      visitor_hash: visitorHash,
    })
  } catch (error) {
    console.error("Page view not stored", error)
  }
  return new NextResponse(null, { status: 204 })
}
