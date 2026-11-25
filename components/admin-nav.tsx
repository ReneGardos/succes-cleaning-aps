"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { BarChart3, CalendarDays, Clock, ExternalLink, FileSignature, FileText, LayoutDashboard, LogOut, Mail, MapPin, Menu, Settings, Users, X } from "lucide-react"

const groups = [
  { title: "Drift", links: [
    { href: "/dashboard/admin", label: "Overblik", icon: LayoutDashboard, exact: true },
    { href: "/dashboard/admin/vagtplan", label: "Vagtplan", icon: CalendarDays },
    { href: "/dashboard/admin/timer", label: "Timer", icon: Clock },
    { href: "/dashboard/admin/steder", label: "Steder", icon: MapPin },
  ] },
  { title: "Kunder og salg", links: [
    { href: "/dashboard/admin/mail", label: "Mail", icon: Mail },
    { href: "/dashboard/admin/tilbud", label: "Tilbud", icon: FileSignature },
    { href: "/dashboard/admin/leads", label: "Leads", icon: FileText },
  ] },
  { title: "Team og system", links: [
    { href: "/dashboard/admin/statistik", label: "Statistik", icon: BarChart3 },
    { href: "/dashboard/admin/brugere", label: "Medarbejdere", icon: Users },
    { href: "/dashboard/admin/indstillinger", label: "Indstillinger", icon: Settings },
  ] },
]

const allLinks = groups.flatMap((g) => g.links)

/** Bootstrap-style admin sidebar + topbar. */
export default function AdminNav() {
  const pathname = usePathname() ?? ""
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [pathname])
  const isActive = (href: string, exact?: boolean) => (exact ? pathname === href : pathname.startsWith(href))
  const current = [...allLinks].sort((a, b) => b.href.length - a.href.length).find((l) => isActive(l.href, l.exact))

  return (
    <>
      <aside className={`adm-sidebar${open ? " is-open" : ""}`} aria-label="Administration">
        <div className="adm-brand">
          <Link href="/dashboard/admin"><Image src="/images/brand-logo-horizontal-white.png" alt="Success Cleaning" width={150} height={59} priority /></Link>
          <button type="button" className="adm-sidebar-close" onClick={() => setOpen(false)} aria-label="Luk menu"><X className="size-5" /></button>
        </div>
        <nav className="adm-menu">
          {groups.map((g) => (
            <div key={g.title} className="adm-menu-group">
              <p className="adm-menu-title">{g.title}</p>
              {g.links.map(({ href, label, icon: Icon, exact }) => (
                <Link key={href} href={href} aria-current={isActive(href, exact) ? "page" : undefined}>
                  <Icon className="size-[18px]" aria-hidden="true" /><span>{label}</span>
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div className="adm-sidebar-foot">
          <Link href="/" target="_blank"><ExternalLink className="size-4" aria-hidden="true" /> Se hjemmesiden</Link>
        </div>
      </aside>
      {open && <button type="button" className="adm-backdrop" aria-label="Luk menu" onClick={() => setOpen(false)} />}

      <header className="adm-topbar">
        <button type="button" className="adm-toggle" onClick={() => setOpen(true)} aria-label="Åbn menu" aria-expanded={open}><Menu className="size-5" /></button>
        <nav aria-label="Brødkrumme" className="adm-crumbs"><Link href="/dashboard/admin">Admin</Link>{current && current.href !== "/dashboard/admin" && <><span>/</span><strong>{current.label}</strong></>}</nav>
        <div className="adm-topbar-actions">
          <Link href="/dashboard/admin/vagtplan?ny=1" className="adm-btn adm-btn-primary adm-hide-sm">+ Ny vagt</Link>
          <Link href="/dashboard/admin/tilbud" className="adm-btn adm-btn-light adm-hide-sm">Tilbud</Link>
          <form action="/auth/sign-out" method="post"><button type="submit" className="adm-btn adm-btn-light" aria-label="Log ud"><LogOut className="size-4" aria-hidden="true" /><span className="adm-hide-sm">Log ud</span></button></form>
        </div>
      </header>
    </>
  )
}
