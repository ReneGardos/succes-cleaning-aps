import Link from "next/link"

const footerLinks = {
  services: [
  { label: "Alle services", href: "/services" },
  { label: "Kontorrengøring", href: "/services/erhvervsrengoering" },
  { label: "Industri & produktion", href: "/services/industri" },
  { label: "Ejendomsservice", href: "/services/ejendomsservice" },
  { label: "Vinduer & glas", href: "/services/vinduespolering" },
  { label: "Byggerengøring", href: "/services/byggerengoering" },
  { label: "Gulv & overflader", href: "/services/gulvpleje" },
  { label: "Hygiejne & facility", href: "/services/hygiejne" },
  ],
  company: [
  { label: "Om Os", href: "/om-os" },
  { label: "Brancher", href: "/brancher" },
  { label: "Bæredygtighed", href: "/baeredygtighed" },
  { label: "Kontakt", href: "/kontakt" },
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
  <div className="mt-6 text-sm text-muted-foreground">
  <p>Vi dækker hele Midtjylland</p>
  </div>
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
                <a href="tel:+4521127055" className="hover:text-primary transition-colors">
                  +45 21 12 70 55
                </a>
              </li>
              <li>
                <a href="mailto:info@succescleaning.dk" className="hover:text-primary transition-colors">
                  info@succescleaning.dk
                </a>
              </li>
              <li>
                Tingvejen 14<br />
                8600 Silkeborg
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
