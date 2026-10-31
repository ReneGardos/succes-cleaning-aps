"use client"

import Link from "next/link"
import { ChevronDown, Menu, X } from "lucide-react"
import { useState } from "react"
import GoldButton from "@/components/gold-button"

const serviceLinks = [["Alle services", "/services"], ["Erhvervsrengøring", "/services/erhvervsrengoering"], ["Industri & produktion", "/services/industrirengoering"], ["Ejendomsservice", "/services/ejendomsservice"], ["Vinduer & glas", "/services/vinduespolering"], ["Byggerengøring", "/services/byggerengoering"], ["Gulv & overflader", "/services/gulvpleje"], ["Hygiejne & facility", "/services/hygiejneservice"], ["Specialrengøring", "/services/specialrengoering"]]
const processLinks = [["Sådan arbejder vi", "/saadan-arbejder-vi"], ["Opstart", "/saadan-arbejder-vi/opstart"], ["Planlægning", "/saadan-arbejder-vi/planlaegning"], ["Rengøringsaftaler", "/saadan-arbejder-vi/rengoeringsaftaler"], ["Opfølgning", "/saadan-arbejder-vi/opfoelgning"]]
const companyLinks = [["Om Success Cleaning", "/om-os"], ["Vores historie", "/om-os/vores-historie"], ["Vores team", "/om-os/vores-team"], ["Kvalitet", "/kvalitet"], ["Miljø og ansvar", "/miljo-og-ansvar"], ["Cases og referencer", "/referencer"], ["Kundetilfredshed", "/kundetilfredshed"], ["Priser", "/priser"]]
const knowledgeLinks = [["Viden", "/viden"], ["Nyheder", "/nyheder"], ["Rengøringsguides", "/viden/rengoeringsguides"]]
const industryLinks = [["Alle brancher", "/brancher"], ["Kontor & administration", "/brancher#kontor"], ["Detail & butik", "/brancher#detail"], ["Industri", "/brancher#industri"], ["Sundhed & klinik", "/brancher#sundhed"]]
const jobLinks = [["Karriere", "/karriere"], ["Mød teamet", "/om-os/medarbejdere"], ["Bliv medarbejder", "/medarbejder"]]

function DesktopDropdown({ label, links }: { label: string; links: string[][] }) { return <div className="reference-dropdown"><button type="button">{label} <ChevronDown className="size-4" /></button><div className="reference-dropdown-menu">{links.map(([text, href]) => <Link href={href} key={href}>{text}</Link>)}</div></div> }
function MobileDropdown({ label, links, close }: { label: string; links: string[][]; close: () => void }) { return <details><summary>{label} <ChevronDown className="size-4" /></summary><div>{links.map(([text, href]) => <Link href={href} key={href} onClick={close}>{text}</Link>)}</div></details> }

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return <header className="reference-header"><div className="reference-utility"><div><span>Erhvervsrengøring i hele Midtjylland</span><span>Fast kvalitet. Fleksibel service.</span><a href="tel:+4521127055">21 12 70 55</a></div></div><div className="reference-header-inner"><Link href="/" className="reference-logo" onClick={close}>Succes Cleaning</Link><nav className="reference-nav" aria-label="Hovednavigation"><Link href="/">Hjem</Link><DesktopDropdown label="Vores services" links={serviceLinks} /><DesktopDropdown label="Sådan arbejder vi" links={processLinks} /><DesktopDropdown label="Brancher" links={industryLinks} /><DesktopDropdown label="Virksomhed" links={companyLinks} /><DesktopDropdown label="Karriere" links={jobLinks} /><DesktopDropdown label="Viden og nyheder" links={knowledgeLinks} /><Link href="/kontakt">Kontakt</Link></nav><div className="reference-header-actions"><a className="reference-phone" href="tel:+4521127055">21 12 70 55</a><GoldButton href="/kontakt">Indhent tilbud</GoldButton></div><button className="reference-menu-button" aria-label={open ? "Luk menu" : "Åbn menu"} aria-expanded={open} onClick={() => setOpen(value => !value)}>{open ? <X /> : <Menu />}</button></div>{open && <div className="reference-mobile-menu"><nav aria-label="Mobilnavigation"><Link href="/" onClick={close}>Hjem</Link><MobileDropdown label="Om os" links={aboutLinks} close={close} /><MobileDropdown label="Services" links={serviceLinks} close={close} /><MobileDropdown label="Brancher" links={industryLinks} close={close} /><MobileDropdown label="Karriere" links={jobLinks} close={close} /><Link href="/kontakt" onClick={close}>Kontakt</Link><a href="tel:+4521127055" onClick={close}>Ring 21 12 70 55</a><GoldButton href="/kontakt" className="w-full">Indhent tilbud</GoldButton></nav></div>}</header>
}
