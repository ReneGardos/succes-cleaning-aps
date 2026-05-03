import { NextRequest, NextResponse } from "next/server"
import { readLeads } from "@/lib/backend/contact"

export const runtime = "nodejs"

function isAuthorized(request: NextRequest) {
  const adminToken = process.env.ADMIN_API_TOKEN

  if (!adminToken) {
    return false
  }

  const header = request.headers.get("authorization")

  return header === `Bearer ${adminToken}`
}

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ message: "Ikke autoriseret." }, { status: 401 })
  }

  const leads = await readLeads()

  return NextResponse.json({ leads })
}
