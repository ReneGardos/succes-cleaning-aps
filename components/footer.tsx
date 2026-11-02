import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react"
import { siteContact } from "@/lib/site-data"

const serviceLinks = [
  { label: "Erhvervsrengøring", href: "/services/erhvervsrengoering" },
  { label: "Kontorrengøring", href: "/services/kontorrengoering" },
  { label: "Industrirengøring", href: "/services/industrirengoering" },
  { label: "Butiksrengøring", href: "/services/butiksrengoring" },
  { label: "Ejendomsservice", href: "/services/ejendomsservice" },
]

const companyLinks = [
  { label: "Om os", href: "/om-os" },
  { label: "Sådan arbejder vi", href: "/saadan-arbejder-vi" },
  { label: "Brancher", href: "/brancher" },
  { label: "Karriere", href: "/karriere" },
  { label: "Få et tilbud", href: "/tilbud" },
]

const legalLinks = [
  { label: "Privatlivspolitik", href: "/privatlivspolitik" },
  { label: "Cookiepolitik", href: "/cookiepolitik" },
]

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="sc-footer-col">
      <h2 className="sc-footer-heading">{title}</h2>
      {children}
    </div>
  )
}

export function Footer() {
  return (
    <footer className="sc-footer">
      <div className="sc-footer-cta">
        <div className="sc-footer-container sc-footer-cta-inner">
          <div>
            <p className="sc-footer-eyebrow">Klar til rene rammer?</p>
            <p className="sc-footer-cta-title text-balance">Fortæl os om jeres lokaler, så vender vi tilbage med et konkret forslag.</p>
          </div>
          <div className="sc-footer-cta-actions">
            <Link href="/tilbud" className="sc-footer-btn-primary">
              Få et uforpligtende tilbud
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <a href={siteContact.phoneHref} className="sc-footer-btn-ghost">
              Ring {siteContact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <div className="sc-footer-container sc-footer-grid">
        <FooterColumn title="Success Cleaning">
          <Link href="/" className="sc-footer-logo" aria-label="Success Cleaning forside">
            <span style={{ display: "block", width: "93px", height: "120px", overflow: "hidden", borderRadius: "6px" }}><Image src="/images/logo-original.png" alt="Success Cleaning ApS" width={1024} height={1536} style={{ width: "144px", height: "216px", maxWidth: "none", margin: "-44px 0 0 -27px" }} /></span>
          </Link>
          <p className="sc-footer-text">
            Familieejet rengøringsvirksomhed, der leverer professionel erhvervsrengøring til virksomheder,
            institutioner og ejendomme i Midtjylland.
          </p>
          <Link href="/om-os" className="sc-footer-inline-link">
            Læs mere om os
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </FooterColumn>

        <FooterColumn title="Services">
          <ul className="sc-footer-list">
            {serviceLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="sc-footer-all">
                Alle services
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </li>
          </ul>
        </FooterColumn>

        <FooterColumn title="Virksomhed">
          <ul className="sc-footer-list">
            {companyLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </FooterColumn>

        <FooterColumn title="Kontakt">
          <address className="sc-footer-contact">
            <a href={siteContact.phoneHref}>
              <Phone aria-hidden="true" className="size-4" />
              {siteContact.phoneDisplay}
            </a>
            <a href={`mailto:${siteContact.email}`}>
              <Mail aria-hidden="true" className="size-4" />
              {siteContact.email}
            </a>
            <span>
              <MapPin aria-hidden="true" className="size-4" />
              <span>
                {siteContact.address}
                <br />
                {siteContact.postalCode} {siteContact.city}
              </span>
            </span>
          </address>
          <Link href="/tilbud" className="sc-footer-btn-outline">
            Få et tilbud
          </Link>
        </FooterColumn>
      </div>

      <div className="sc-footer-bottom">
        <div className="sc-footer-container sc-footer-bottom-inner">
          <p>&copy; {new Date().getFullYear()} Success Cleaning ApS. Alle rettigheder forbeholdes.</p>
          <ul>
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
