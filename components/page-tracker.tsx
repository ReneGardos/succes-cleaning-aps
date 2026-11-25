"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

const ignored = ["/dashboard", "/admin", "/auth", "/medarbejder", "/kunde"]

/** Cookieless page view counter. Sends path, referrer and UTM source only. */
export default function PageTracker() {
  const pathname = usePathname()

  useEffect(() => {
    if (!pathname || ignored.some((prefix) => pathname.startsWith(prefix))) return
    const params = new URLSearchParams(window.location.search)
    const payload = JSON.stringify({
      path: pathname,
      referrer: document.referrer || "",
      utm: params.get("utm_source") ?? "",
      width: window.innerWidth,
    })
    try {
      if (navigator.sendBeacon) navigator.sendBeacon("/api/track", new Blob([payload], { type: "application/json" }))
      else fetch("/api/track", { method: "POST", body: payload, keepalive: true, headers: { "content-type": "application/json" } })
    } catch {
      // Statistics must never break the page.
    }
  }, [pathname])

  return null
}
