"use client"

import Link from "next/link"
import { ChevronDown, Menu, X } from "lucide-react"
import { useState } from "react"
import GoldButton from "@/components/gold-button"

const serviceLinks = [["Daglig rengøring", "/services/erhvervsrengoring"], ["Specialrengøring", "/services/specialrengoering"], ["Ejendomsservice", "/services/ejendomsservice"], ["Alle services", "/services"]]
const industryLinks = [["Kontorer", "/brancher/kontorer"], ["Detailhandel", "/brancher/butikker"], ["Industri og produktion", "/brancher/industri"], ["Lager og logistik", "/brancher/lager-logistik"], ["Institutioner", "/brancher/institutioner"], ["Ejendomme", "/brancher/ejendomme"]]
const aboutLinks = [["Vores historie", "/om-os/vores-historie"], ["Vores vision", "/om-os/vores-vision"], ["Vores værdier", "/om-os/vores-vaerdier"], ["Vores team", "/om-os/vores-team"], ["Sådan arbejder vi", "/saadan-arbejder-vi"], ["Kvalitet og ansvar", "/kvalitet"], ["Miljø og ESG", "/miljo-og-ansvar"]]
const jobLinks = [["Ledige stillinger", "/karriere/ledige-stillinger"], ["Deltidsjob", "/karriere/deltidsjob"], ["Fuldtidsjob", "/karriere/fuldtidsjob"], ["Uopfordret ansøgning", "/karriere/uopfordret-ansoegning"]]
const contactLinks = [["Kontaktinformation", "/kontakt"], ["Få et tilbud", "/tilbud"], ["FAQ", "/viden"]]

function DesktopDropdown({ label, links }: { label: string; links: string[][] }) { return <div className="reference-dropdown"><button type="button" aria-haspopup="true">{label} <ChevronDown aria-hidden="true" className="size-4" /></button><div className="reference-dropdown-menu">{links.map(([text, href]) => <Link href={href} key={href}>{text}</Link>)}</div></div> }
function MobileDropdown({ label, links, close }: { label: string; links: string[][]; close: () => void }) { return <details><summary>{label} <ChevronDown aria-hidden="true" className="size-4" /></summary><div>{links.map(([text, href]) => <Link href={href} key={href} onClick={close}>{text}</Link>)}</div></details> }

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return <header className="reference-header"><div className="reference-utility"><div><span>Erhvervsrengøring i hele Midtjylland</span><a href="tel:+4521127055">21 12 70 55</a><a href="mailto:info@successcleaning.dk">info@successcleaning.dk</a></div></div><div className="reference-header-inner"><Link href="/" className="reference-logo" onClick={close}>Success Cleaning</Link><nav className="reference-nav" aria-label="Hovednavigation"><DesktopDropdown label="Services" links={serviceLinks} /><DesktopDropdown label="Brancher" links={industryLinks} /><DesktopDropdown label="Om os" links={aboutLinks} /><DesktopDropdown label="Karriere" links={jobLinks} /><DesktopDropdown label="Kontakt" links={contactLinks} /></nav><div className="reference-header-actions"><GoldButton href="/tilbud">Få et tilbud</GoldButton></div><button className="reference-menu-button" aria-label={open ? "Luk menu" : "Åbn menu"} aria-expanded={open} onClick={() => setOpen(value => !value)}>{open ? <X /> : <Menu />}</button></div>{open && <div className="reference-mobile-menu"><nav aria-label="Mobilnavigation"><MobileDropdown label="Services" links={serviceLinks} close={close} /><MobileDropdown label="Brancher" links={industryLinks} close={close} /><MobileDropdown label="Om os" links={aboutLinks} close={close} /><MobileDropdown label="Karriere" links={jobLinks} close={close} /><MobileDropdown label="Kontakt" links={contactLinks} close={close} /><GoldButton href="/tilbud" className="w-full">Få et tilbud</GoldButton></nav></div>}</header>
}
