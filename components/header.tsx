"use client"

import Link from "next/link"
import { ChevronDown, Menu, X } from "lucide-react"
import { useState } from "react"
import GoldButton from "@/components/gold-button"

const serviceLinks = [["Erhvervsrengøring", "/services/erhvervsrengoering"], ["Industri & produktion", "/services/industri"], ["Ejendomsservice", "/services/ejendomsservice"], ["Vinduer & glas", "/services/vinduespolering"], ["Byggerengøring", "/services/byggerengoering"]]
const links = [["Forside", "/"], ["Om os", "/om-os"], ["Karriere", "/om-os/medarbejdere"], ["Kontakt", "/kontakt"]]

export default function Header() {
  const [open, setOpen] = useState(false)
  return <header className="reference-header"><div className="reference-header-inner"><Link href="/" className="reference-logo" onClick={() => setOpen(false)}>Succes Cleaning</Link><nav className="reference-nav" aria-label="Hovednavigation"><Link href="/">Forside</Link><div className="reference-dropdown"><button type="button">Services <ChevronDown className="size-4" /></button><div className="reference-dropdown-menu"><Link href="/services">Alle services</Link>{serviceLinks.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}</div></div>{links.slice(1).map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}</nav><div className="reference-desktop-cta"><GoldButton href="/kontakt">Få et tilbud</GoldButton></div><button className="reference-menu-button" aria-label={open ? "Luk menu" : "Åbn menu"} aria-expanded={open} onClick={() => setOpen(value => !value)}>{open ? <X /> : <Menu />}</button></div>{open && <div className="reference-mobile-menu"><nav aria-label="Mobilnavigation"><Link href="/" onClick={() => setOpen(false)}>Forside</Link><details><summary>Services <ChevronDown className="size-4" /></summary><div>{serviceLinks.map(([label, href]) => <Link href={href} key={href} onClick={() => setOpen(false)}>{label}</Link>)}</div></details>{links.slice(1).map(([label, href]) => <Link href={href} key={href} onClick={() => setOpen(false)}>{label}</Link>)}<GoldButton href="/kontakt" className="w-full">Få et tilbud</GoldButton></nav></div>}</header>
}
