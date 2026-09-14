"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const serviceLinks = [
  ["ERHVERV", ["Erhvervsrengøring", "/services/erhvervsrengoering"], ["Kontorrengøring", "/services/kontorrengoering"], ["Industrirengøring", "/services/industrirengoering"]],
  ["EJENDOM", ["Ejendomsservice", "/services/ejendomsservice"], ["Trappevask", "/services/trappevask"], ["Forbrugsvarer", "/services/forbrugsvarer"]],
  ["SPECIAL", ["Byggerengøring", "/services/byggerengoering"], ["Hovedrengøring", "/services/hovedrengoering"], ["Flytterengøring", "/services/flytterengoering"]],
  ["FACILITY", ["Facility services", "/services/facility-services"], ["Vinduespolering", "/services/vinduespolering"], ["Gulvpleje", "/services/gulvpleje"]],
] as const

const aboutLinks = [
  ["Om Success Cleaning", "/om-os"],
  ["Medarbejdere", "/om-os/medarbejdere"],
  ["Vores vision", "/om-os/vores-vision"],
  ["Vores værdier", "/om-os/vores-vaerdier"],
  ["Kvalitet", "/om-os/kvalitet"],
] as const

const navLinks = [
  { href: "/", label: "Forside" },
  { href: "/services", label: "Services" },
  { href: "/brancher", label: "Brancher" },
  { href: "/om-os", label: "Om os" },
  { href: "/baeredygtighed", label: "Bæredygtighed" },
  { href: "/kontakt", label: "Kontakt" },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [mega, setMega] = useState<string | null>(null)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold-dark/20 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="gold-gradient block h-8 w-1" />
          <span className="font-serif text-xl tracking-wide text-foreground">SUCCESS <span className="text-gold-gradient">CLEANING</span></span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => {
            const isDropdown = link.label === "Services" || link.label === "Om os"
            return isDropdown ? (
              <div key={link.href} className="relative" onMouseEnter={() => setMega(link.label)} onMouseLeave={() => setMega(null)}>
                <Link href={link.href} className="flex items-center gap-1 py-8 text-[11px] uppercase tracking-[.16em] text-foreground/70 transition hover:text-gold-dark">
                  {link.label}<ChevronDown className="size-3" />
                </Link>
                {mega === link.label && (
                  <div className="absolute left-1/2 top-full -translate-x-1/2 border border-gold-dark/25 bg-white p-7 shadow-xl" onMouseEnter={() => setMega(link.label)}>
                    {link.label === "Services" ? (
                      <div className="grid w-[720px] grid-cols-4 gap-6">
                        {serviceLinks.map(([label, ...items]) => <div key={label}><p className="mb-4 text-[10px] tracking-[.2em] text-gold-dark">{label}</p>{items.map(([item, href]) => <Link key={item} href={href} className="block py-1.5 text-sm text-foreground/70 hover:text-gold-dark">{item}</Link>)}<Link href="/services" className="mt-3 block text-xs uppercase tracking-widest text-gold-dark">Se alle →</Link></div>)}
                      </div>
                    ) : (
                      <div className="w-64">
                        <p className="mb-4 text-[10px] tracking-[.2em] text-gold-dark">OM SUCCESS CLEANING</p>
                        {aboutLinks.map(([label, href]) => <Link key={href} href={href} className="block border-b border-border py-3 text-sm text-foreground/70 last:border-0 hover:text-gold-dark">{label}</Link>)}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : <Link key={link.href} href={link.href} className="py-8 text-[11px] uppercase tracking-[.16em] text-foreground/70 transition hover:text-gold-dark">{link.label}</Link>
          })}
        </nav>
        <div className="hidden lg:block"><Button asChild className="gold-button h-11 rounded-md px-6 text-[11px] font-bold uppercase tracking-widest"><Link href="/kontakt">Få et tilbud</Link></Button></div>
        <button className="p-2 text-foreground lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Luk menu" : "Åbn menu"}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && <div className="border-t border-border bg-white px-6 py-5 lg:hidden"><nav className="flex flex-col gap-1">{navLinks.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="border-b border-border py-3 text-sm uppercase tracking-widest text-foreground">{link.label}</Link>)}<Link href="/kontakt" onClick={() => setOpen(false)} className="gold-button mt-4 inline-flex h-12 items-center justify-center text-sm font-bold uppercase tracking-widest">Få et tilbud</Link></nav></div>}
    </header>
  )
}

export default Header
