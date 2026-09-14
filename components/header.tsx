"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const serviceLinks = [
  ["ERHVERV", [["Erhvervsrengøring", "/services/erhvervsrengoering"], ["Kontorrengøring", "/services/kontorrengoering"], ["Daglig erhvervsrengøring", "/services/daglig-erhvervsrengoering"], ["Hovedrengøring", "/services/hovedrengoring"]]],
  ["INDUSTRI", [["Industrirengøring", "/services/industrirengoering"], ["Produktionsrengøring", "/services/produktionsrengoering"], ["Lager & logistik", "/brancher/lager-logistik"]]],
  ["EJENDOM", [["Ejendomsservice", "/services/ejendomsservice"], ["Trappevask", "/services/trappevask"], ["Forbrugsvarer", "/services/forbrugsvarer"]]],
  ["SPECIAL", [["Vinduespolering", "/services/vinduespolering"], ["Byggerengøring", "/services/byggerengoering"], ["Gulvpleje", "/services/gulvpleje"], ["Flytterengøring", "/services/flytterengoring"]]],
] as const

const aboutLinks = [["Om Success Cleaning", "/om-os"], ["Medarbejdere", "/om-os/medarbejdere"], ["Vores vision", "/om-os/vores-vision"], ["Vores værdier", "/om-os/vores-vaerdier"], ["Kvalitet", "/om-os/kvalitet"]] as const
const branchLinks = [["Kontor", "/brancher#kontor"], ["Industri & produktion", "/brancher#industri"], ["Ejendomme", "/brancher#ejendomme"], ["Lager & logistik", "/brancher#lager"], ["Detail & klinik", "/brancher#detail"], ["Byggeri", "/brancher#byggeri"]] as const
const navLinks = [{ href: "/", label: "Forside" }, { href: "/services", label: "Services" }, { href: "/brancher", label: "Brancher" }, { href: "/om-os", label: "Om os" }, { href: "/baeredygtighed", label: "Bæredygtighed" }, { href: "/kontakt", label: "Kontakt" }]

export function Header() {
  const [open, setOpen] = useState(false)
  const [mega, setMega] = useState<string | null>(null)
  const [mobileSection, setMobileSection] = useState<string | null>(null)
  const toggleMobile = (section: string) => setMobileSection(mobileSection === section ? null : section)
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-gold-dark/20 bg-white/92 backdrop-blur-xl">
    <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8"><Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}><span className="gold-gradient block h-8 w-1" /><span className="font-serif text-xl tracking-wide text-foreground">SUCCESS <span className="text-gold-gradient">CLEANING</span></span></Link>
      <nav className="hidden items-center gap-6 lg:flex">{navLinks.map((link) => { const dropdown = link.label === "Services" || link.label === "Om os" || link.label === "Brancher"; return dropdown ? <div key={link.href} className="relative" onMouseEnter={() => setMega(link.label)} onMouseLeave={() => setMega(null)}><Link href={link.href} className="flex items-center gap-1 py-8 text-[11px] uppercase tracking-[.16em] text-foreground/70 transition hover:text-gold-dark">{link.label}<ChevronDown className="size-3" /></Link>{mega === link.label && <div className="absolute left-1/2 top-full -translate-x-1/2 border border-gold-dark/25 bg-white p-7 shadow-xl" onMouseEnter={() => setMega(link.label)}>{link.label === "Services" ? <div className="grid w-[720px] grid-cols-4 gap-6">{serviceLinks.map(([label, items]) => <div key={label}><p className="mb-4 text-[10px] tracking-[.2em] text-gold-dark">{label}</p>{items.map(([item, href]) => <Link key={item} href={href} className="block py-1.5 text-sm text-foreground/70 hover:text-gold-dark">{item}</Link>)}<Link href="/services" className="mt-3 block text-xs uppercase tracking-widest text-gold-dark">Se alle →</Link></div>)}</div> : <div className="w-64"><p className="mb-4 text-[10px] tracking-[.2em] text-gold-dark">{link.label === "Om os" ? "OM SUCCESS CLEANING" : "VORES BRANCHER"}</p>{(link.label === "Om os" ? aboutLinks : branchLinks).map(([label, href]) => <Link key={href} href={href} className="block border-b border-border py-3 text-sm text-foreground/70 last:border-0 hover:text-gold-dark">{label}</Link>)}</div>}</div>}</div> : <Link key={link.href} href={link.href} className="py-8 text-[11px] uppercase tracking-[.16em] text-foreground/70 transition hover:text-gold-dark">{link.label}</Link> })}</nav>
      <div className="hidden lg:block"><Button asChild className="gold-button h-11 rounded-md px-6 text-[11px] font-bold uppercase tracking-widest"><Link href="/kontakt">Få et tilbud</Link></Button></div><button className="flex size-11 items-center justify-center text-foreground lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Luk menu" : "Åbn menu"} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
    </div>
    {open && <div className="mobile-menu border-t border-border bg-white px-6 py-5 lg:hidden"><nav className="flex flex-col gap-1"><Link href="/" onClick={() => setOpen(false)} className="mobile-nav-link">Forside</Link><MobileAccordion label="Services" open={mobileSection === "Services"} onToggle={() => toggleMobile("Services")}><div className="mobile-submenu">{serviceLinks.flatMap(([, items]) => items).map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}</div></MobileAccordion><MobileAccordion label="Brancher" open={mobileSection === "Brancher"} onToggle={() => toggleMobile("Brancher")}><div className="mobile-submenu">{branchLinks.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}</div></MobileAccordion><MobileAccordion label="Om os" open={mobileSection === "Om os"} onToggle={() => toggleMobile("Om os")}><div className="mobile-submenu">{aboutLinks.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}</div></MobileAccordion><Link href="/baeredygtighed" onClick={() => setOpen(false)} className="mobile-nav-link">Bæredygtighed</Link><Link href="/kontakt" onClick={() => setOpen(false)} className="mobile-nav-link">Kontakt</Link><Link href="/kontakt" onClick={() => setOpen(false)} className="gold-button mt-4 inline-flex h-12 items-center justify-center text-sm font-bold uppercase tracking-widest">Få et tilbud</Link></nav></div>}
  </header>
}

function MobileAccordion({ label, open, onToggle, children }: { label: string; open: boolean; onToggle: () => void; children: React.ReactNode }) { return <div className="border-b border-border"><button onClick={onToggle} className="mobile-nav-link w-full" aria-expanded={open}>{label}<span className="text-gold">{open ? "−" : "+"}</span></button>{open && children}</div> }
export default Header
