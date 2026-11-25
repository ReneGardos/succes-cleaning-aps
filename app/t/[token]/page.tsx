import { notFound } from "next/navigation"
import { CheckCircle2 } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { createAdminClient } from "@/lib/supabase/admin"
import { isExpired, loadQuoteByToken } from "@/lib/backend/quotes"
import { privateMeta } from "@/lib/seo"
import QuoteDocument from "@/components/quote-document"
import { PrintButton, QuoteResponse } from "@/components/quote-response"

export const metadata = { ...privateMeta, title: { absolute: "Tilbud | Success Cleaning" } }
export const dynamic = "force-dynamic"

export default async function PublicQuote({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  const quote = await loadQuoteByToken(token)
  if (!quote || quote.status === "draft") notFound()

  // Record the first time the customer (not a logged-in admin) opens it.
  if (!quote.viewed_at) {
    const { data: { user } } = await (await createClient()).auth.getUser()
    if (!user) await createAdminClient().from("quotes").update({ viewed_at: new Date().toISOString() }).eq("id", quote.id)
  }
  const expired = isExpired(quote)

  return (
    <main className="quote-page">
      <div className="quote-toolbar"><PrintButton /></div>
      <QuoteDocument quote={quote} />
      <div className="quote-page-actions">
        {quote.status === "accepted" ? (
          <p className="quote-accepted"><CheckCircle2 className="size-5" aria-hidden="true" /> Accepteret {quote.accepted_at ? new Date(quote.accepted_at).toLocaleDateString("da-DK", { timeZone: "Europe/Copenhagen" }) : ""}{quote.accepted_name ? ` af ${quote.accepted_name}` : ""}. Tak for tilliden!</p>
        ) : quote.status === "declined" ? (
          <p className="quote-accepted is-declined">Tilbuddet er afvist. Kontakt os gerne på +45 50 90 79 07, hvis I vil have et justeret tilbud.</p>
        ) : expired ? (
          <p className="quote-accepted is-declined">Tilbuddet er udløbet. Kontakt os på +45 50 90 79 07 for et opdateret tilbud.</p>
        ) : (
          <QuoteResponse token={token} defaultName={quote.recipient_name ?? ""} />
        )}
      </div>
    </main>
  )
}
