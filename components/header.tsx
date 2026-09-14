"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const serviceLinks = [
  ["ERHVERV", "Erhvervsrengøring", "Industrirengøring", "Ejendomsservice"],
  ["VINDUER", "Vinduespolering", "Glaspartier", "Facadeglas"],
  ["SPECIAL", "Byggerengøring", "Hovedrengøring", "Flytterengøring"],
  ["FACILITY", "Facility services", "Toiletservice", "Forbrugsvarer"],
]
const navLinks = [{ href: "/", label: "Forside" }, { href: "/services", label: "Services" }, { href: "/brancher", label: "Brancher" }, { href: "/om-os", label: "Om os" }, { href: "/cases", label: "Cases" }, { href: "/baeredygtighed", label: "Bæredygtighed" }, { href: "/kontakt", label: "Kontakt" }]

export function Header() {
  const [open, setOpen] = useState(false)
  const [mega, setMega] = useState(false)
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-[#F7E7A8]/20 bg-[#050505]/85 backdrop-blur-xl">
    <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
      <Link href="/" className="group flex items-center gap-3"><span className="gold-gradient block h-8 w-1" /><span className="font-serif text-xl tracking-wide text-white">SUCCESS <span className="text-gold-gradient">CLEANING</span></span></Link>
      <nav className="hidden items-center gap-6 lg:flex">
        {navLinks.map((link) => link.label === "Services" ? <div key={link.href} className="relative" onMouseEnter={() => setMega(true)} onMouseLeave={() => setMega(false)}><Link href={link.href} className="flex items-center gap-1 py-8 text-[11px] uppercase tracking-[.16em] text-white/65 transition hover:text-gold-light">{link.label}<ChevronDown className="size-3" /></Link>{mega && <div className="absolute left-1/2 top-full w-[680px] -translate-x-1/2 border border-[#D4AF37]/30 bg-[#0a0a0a] p-6 shadow-2xl"><div className="grid grid-cols-4 gap-5">{serviceLinks.map(([label,...items]) => <div key={label}><p className="mb-4 text-[10px] tracking-[.2em] text-gold-light">{label}</p>{items.map(item => <Link key={item} href="/services" className="block py-1.5 text-sm text-white/65 hover:text-white">{item}</Link>)}<Link href="/services" className="mt-3 block text-xs uppercase tracking-widest text-gold">Se alle →</Link></div>)}</div></div>}</div> : <Link key={link.href} href={link.href} className="py-8 text-[11px] uppercase tracking-[.16em] text-white/65 transition hover:text-gold-light">{link.label}</Link>)}
      </nav>
      <div className="hidden lg:block"><Button asChild className="gold-button h-11 rounded-none px-6 text-[11px] font-bold uppercase tracking-widest"><Link href="/kontakt">Få et tilbud</Link></Button></div>
      <button className="p-2 text-white lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Luk menu" : "Åbn menu"}>{open ? <X /> : <Menu />}</button>
    </div>
    {open && <div className="border-t border-[#D4AF37]/20 bg-[#080808] px-6 py-5 lg:hidden"><nav className="flex flex-col gap-1">{navLinks.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="border-b border-white/5 py-4 text-xs uppercase tracking-[.18em] text-white/75">{link.label}</Link>)}<Link href="/kontakt" onClick={() => setOpen(false)} className="gold-button mt-4 flex h-12 items-center justify-center text-xs font-bold uppercase tracking-widest">Få et tilbud</Link></nav></div>}
  </header>
}

export default Header
