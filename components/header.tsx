"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import GoldButton from "@/components/gold-button"

const links = [["Forside", "/"], ["Services", "/services"], ["Om os", "/om-os"], ["Karriere", "/medarbejder"], ["Kontakt", "/kontakt"]]

export default function Header() {
  const [open, setOpen] = useState(false)
  return <header className="reference-header"><div className="reference-header-inner"><Link href="/" className="reference-logo" onClick={() => setOpen(false)}>Succes Cleaning</Link><nav className="reference-nav" aria-label="Hovednavigation">{links.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}</nav><div className="reference-desktop-cta"><GoldButton href="/kontakt">Få et tilbud</GoldButton></div><button className="reference-menu-button" aria-label={open ? "Luk menu" : "Åbn menu"} aria-expanded={open} onClick={() => setOpen(value => !value)}>{open ? <X /> : <Menu />}</button></div>{open && <div className="reference-mobile-menu"><nav aria-label="Mobilnavigation">{links.map(([label, href]) => <Link href={href} key={href} onClick={() => setOpen(false)}>{label}</Link>)}<GoldButton href="/kontakt" className="w-full">Få et tilbud</GoldButton></nav></div>}</header>
}
