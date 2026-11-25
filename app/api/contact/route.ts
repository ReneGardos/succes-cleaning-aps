import { NextRequest, NextResponse } from "next/server"
import { ZodError } from "zod"
import { contactSubmissionSchema, createLead, notifyLead, saveLead } from "@/lib/backend/contact"
import { isRateLimited } from "@/lib/backend/rate-limit"

export const runtime = "nodejs"

function getClientKey(request: NextRequest) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  )
}

export async function POST(request: NextRequest) {
  try {
    const clientKey = getClientKey(request)

    if (isRateLimited(clientKey, 10, 15 * 60 * 1000)) {
      return NextResponse.json(
        { message: "For mange beskeder på kort tid. Prøv igen senere." },
        { status: 429 },
      )
    }

    const payload = await request.json().catch(() => null)
    if (!payload || typeof payload !== "object") {
      return NextResponse.json({ message: "Ugyldig forespørgsel. Genindlæs siden og prøv igen." }, { status: 400 })
    }
    const submission = contactSubmissionSchema.parse(payload)

    // Only the new honeypot counts as spam: the old "website" field gets autofilled by browsers.
    if (submission.hp_check) {
      return NextResponse.json({ message: "Tak for din henvendelse." }, { status: 202 })
    }

    const lead = createLead(submission)

    const [saved, notified] = await Promise.allSettled([saveLead(lead), notifyLead(lead)])

    if (saved.status === "rejected") console.error("Contact lead save failed", saved.reason)
    if (notified.status === "rejected") console.error("Contact lead notification failed", notified.reason)

    if (saved.status === "rejected" && notified.status === "rejected") {
      return NextResponse.json(
        { message: "Vi kunne ikke sende beskeden lige nu. Ring til os på +45 50 90 79 07." },
        { status: 502 },
      )
    }

    return NextResponse.json(
      {
        message: "Tak for din henvendelse. Vi vender tilbage hurtigst muligt.",
        id: lead.id,
      },
      { status: 201 },
    )
  } catch (error) {
    if (error instanceof ZodError) {
      const fieldErrors = error.flatten().fieldErrors
      const firstError = Object.values(fieldErrors).flat().find(Boolean)
      return NextResponse.json(
        {
          message: firstError ?? "Tjek felterne og prøv igen.",
          errors: fieldErrors,
        },
        { status: 400 },
      )
    }

    console.error("Contact submission failed", error)

    return NextResponse.json(
      { message: "Vi kunne ikke sende beskeden lige nu. Prøv igen om lidt." },
      { status: 500 },
    )
  }
}
