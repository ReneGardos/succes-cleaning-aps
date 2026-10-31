"use client"

import Link from "next/link"

export default function PremiumCta({ href, children = "Få et tilbud", dark = true }: { href: string; children?: React.ReactNode; dark?: boolean }) {
  return <Link href={href} className={`premium-cta ${dark ? "premium-cta-dark" : "premium-cta-light"}`}><span>{children}</span></Link>
}
