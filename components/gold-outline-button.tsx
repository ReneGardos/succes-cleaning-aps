import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

type GoldOutlineButtonProps = { children: React.ReactNode; href: string; className?: string }

export function GoldOutlineButton({ children, href, className }: GoldOutlineButtonProps) {
  return <Link href={href} className={cn("gold-outline-button inline-flex min-h-12 items-center justify-center gap-3 px-6 text-xs font-bold uppercase tracking-[0.18em]", className)}>{children}<ArrowUpRight aria-hidden="true" className="size-4" /></Link>
}

export default GoldOutlineButton
