import Link from "next/link"
import { siteContact } from "@/lib/site-data"

const footerLinks = {
  services: [
    { label: "Erhvervsrengøring", href: "/services/erhvervsrengoering" },
    { label: "Kontorrengøring", href: "/services/kontorrengoering" },
    { label: "Industrirengøring", href: "/services/industrirengoering" },
    { label: "Butiksrengøring", href: "/services/butiksrengoring" },
    { label: "Ejendomsservice", href: "/services/ejendomsservice" },
    { label: "Alle services", href: "/services" },
  ],
  company: [
    { label: "Om os", href: "/om-os" },
    { label: "Sådan arbejder vi", href: "/saadan-arbejder-vi" },
    { label: "Brancher", href: "/brancher" },
    { label: "Karriere", href: "/karriere" },
    { label: "Få et tilbud", href: "/tilbud" },
  ],
  legal: [
    { label: "Privatlivspolitik", href: "/privatlivspolitik" },
    { label: "Cookiepolitik", href: "/cookiepolitik" },
    { label: "Viden og nyheder", href: "/viden" },
  ],
}

export function Footer() {
  return (
    <footer className="premium-footer">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="footer-logo inline-block" aria-label="Success Cleaning forside">
              <img src="/images/success-cleaning-logo.png" alt="Success Cleaning" width="190" height="90" />
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Professionel erhvervsrengøring i hele Midtjylland. Vi leverer kvalitet, pålidelighed og fleksibilitet.
            </p>
  <div className="mt-6 rounded-lg border border-border bg-secondary/40 p-4 text-sm text-muted-foreground">
    <p className="font-semibold text-foreground">Lokalt nærvær. Professionel drift.</p>
    <p className="mt-1">Vi dækker hele Midtjylland med faste aftaler og personlig opfølgning.</p>
  </div>
  <Link href="/kontakt" className="mt-5 inline-flex items-center rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">Lad os tale om jeres behov</Link>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
              Services
            </h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
              Virksomhed
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
              Kontakt
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href={siteContact.phoneHref} className="hover:text-primary transition-colors">
                  {siteContact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteContact.email}`} className="hover:text-primary transition-colors">
                  {siteContact.email}
                </a>
              </li>
              <li>
                {siteContact.address}<br />
                {siteContact.postalCode} {siteContact.city}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Success Cleaning. Alle rettigheder forbeholdes.
          </p>
          <div className="flex items-center gap-6">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
