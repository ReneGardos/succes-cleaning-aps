import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

export const processSteps = [
  { href: "/saadan-arbejder-vi/planlaegning", label: "Planlægning" },
  { href: "/saadan-arbejder-vi/rengoeringsaftaler", label: "Rengøringsaftaler" },
  { href: "/saadan-arbejder-vi/opstart", label: "Opstart" },
  { href: "/saadan-arbejder-vi/opfoelgning", label: "Opfølgning" },
] as const

export function ProcessNext({ current }: { current: (typeof processSteps)[number]["href"] }) {
  const index = processSteps.findIndex((step) => step.href === current)
  const previous = index > 0 ? processSteps[index - 1] : { href: "/saadan-arbejder-vi", label: "Overblik over forløbet" }
  const next = index < processSteps.length - 1 ? processSteps[index + 1] : null

  return (
    <nav className="pw-next" aria-label="Næste skridt i forløbet">
      <Link href={previous.href} className="pw-next-link">
        <ArrowLeft className="size-5" aria-hidden="true" />
        <span>
          <small>Forrige</small>
          {previous.label}
        </span>
      </Link>
      {next ? (
        <Link href={next.href} className="pw-next-link pw-next-forward">
          <span>
            <small>Næste skridt</small>
            {next.label}
          </span>
          <ArrowRight className="size-5" aria-hidden="true" />
        </Link>
      ) : (
        <Link href="/tilbud" className="pw-next-link pw-next-forward">
          <span>
            <small>Klar til at starte?</small>
            Få et uforpligtende tilbud
          </span>
          <ArrowRight className="size-5" aria-hidden="true" />
        </Link>
      )}
    </nav>
  )
}
