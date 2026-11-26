import Image from "next/image"
import { billingLabel, kr, totals, type Quote } from "@/lib/backend/quotes"

const fmtDate = (value: string | null) => (value ? new Date(value.length === 10 ? `${value}T12:00:00Z` : value).toLocaleDateString("da-DK", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Copenhagen" }) : "")

/** The quote as the customer sees it (also used for print/PDF). */
export default function QuoteDocument({ quote }: { quote: Quote }) {
  const { subtotal, vat, total } = totals(quote.lines, quote.vat_rate)
  const period = quote.billing === "one_time" ? "" : " pr. måned"
  return (
    <article className="quote-doc">
      <header className="quote-doc-head">
        <Image src="/images/email-logo.png" alt="Success Cleaning ApS" width={220} height={72} priority />
        <div className="quote-doc-company">
          <strong>Success Cleaning ApS</strong>
          <span>Tingvejen 14N, 8600 Silkeborg</span>
          <span>+45 50 90 79 07 · info@successcleaningaps.dk</span>
          <span>successcleaningaps.dk</span>
        </div>
      </header>

      <section className="quote-doc-meta">
        <div>
          <small>Tilbud til</small>
          {quote.recipient_company && <strong>{quote.recipient_company}</strong>}
          {quote.recipient_name && <span>Att.: {quote.recipient_name}</span>}
          {quote.recipient_address && <span className="whitespace-pre-line">{quote.recipient_address}</span>}
          {quote.recipient_cvr && <span>CVR {quote.recipient_cvr}</span>}
        </div>
        <dl>
          <div><dt>Tilbud nr.</dt><dd>{quote.quote_number ?? "–"}</dd></div>
          <div><dt>Dato</dt><dd>{fmtDate(quote.sent_at ?? quote.created_at)}</dd></div>
          {quote.valid_until && <div><dt>Gyldigt til</dt><dd>{fmtDate(quote.valid_until)}</dd></div>}
        </dl>
      </section>

      <h1 className="quote-doc-title">{quote.title || "Tilbud på rengøring"}</h1>
      {quote.intro && <p className="quote-doc-intro">{quote.intro}</p>}

      <table className="quote-doc-table">
        <thead><tr><th>Beskrivelse</th><th className="num">Antal</th><th className="num">Pris</th><th className="num">Beløb</th></tr></thead>
        <tbody>
          {quote.lines.map((l, i) => (
            <tr key={l.id ?? i}>
              <td className="whitespace-pre-line">{l.description}</td>
              <td className="num">{l.quantity.toLocaleString("da-DK")} {l.unit}</td>
              <td className="num">{kr(l.unit_price)}</td>
              <td className="num">{kr(l.quantity * l.unit_price)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr><td colSpan={3}>Subtotal ekskl. moms</td><td className="num">{kr(subtotal)}</td></tr>
          <tr><td colSpan={3}>Moms {quote.vat_rate}%</td><td className="num">{kr(vat)}</td></tr>
          <tr className="quote-doc-total"><td colSpan={3}>Total inkl. moms{period}</td><td className="num">{kr(total)}</td></tr>
        </tfoot>
      </table>
      <p className="quote-doc-billing">{billingLabel(quote.billing)} · {kr(subtotal)} ekskl. moms{period}</p>

      {quote.terms && (
        <section className="quote-doc-terms">
          <h2>Betingelser</h2>
          <ul>{quote.terms.split("\n").filter(Boolean).map((t, i) => <li key={i}>{t}</li>)}</ul>
        </section>
      )}

      <footer className="quote-doc-foot">
        <p>Vi ser frem til samarbejdet. Har I spørgsmål, er I altid velkomne til at kontakte os.</p>
        <p><strong>Success Cleaning ApS</strong> · +45 50 90 79 07 · info@successcleaningaps.dk</p>
      </footer>
    </article>
  )
}
