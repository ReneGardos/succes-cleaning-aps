"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BarChart3, CalendarDays, Clock, FileText, LayoutDashboard, Mail, MapPin, Users } from "lucide-react"

const links = [
  { href: "/dashboard/admin", label: "Overblik", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/admin/vagtplan", label: "Vagtplan", icon: CalendarDays },
  { href: "/dashboard/admin/timer", label: "Timer", icon: Clock },
  { href: "/dashboard/admin/steder", label: "Steder", icon: MapPin },
  { href: "/dashboard/admin/mail", label: "Mail", icon: Mail },
  { href: "/dashboard/admin/brugere", label: "Medarbejdere", icon: Users },
  { href: "/dashboard/admin/statistik", label: "Statistik", icon: BarChart3 },
  { href: "/dashboard/admin/leads", label: "Leads", icon: FileText },
]

export default function AdminNav() {
  const pathname = usePathname() ?? ""
  return (
    <nav className="admin-nav" aria-label="Administration">
      <div className="admin-nav-inner">
        {links.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href)
          return (
            <Link key={href} href={href} aria-current={active ? "page" : undefined}>
              <Icon className="size-4" aria-hidden="true" />
              <span>{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
