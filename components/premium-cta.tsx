"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export default function PremiumCta({ href, children = "Få et tilbud", dark = true }: { href: string; children?: React.ReactNode; dark?: boolean }) {
  return <Link href={href} className={`premium-cta ${dark ? "premium-cta-dark" : "premium-cta-light"}`}><span>{children}</span><ArrowUpRight className="size-4" aria-hidden="true" /></Link>
}
