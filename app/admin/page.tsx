import { redirect } from "next/navigation"
import { privateMeta } from "@/lib/seo"
export const metadata = privateMeta

export default function AdminShortcutPage() {
  redirect("/dashboard/admin")
}
