import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

type GoldButtonProps = {
  children: React.ReactNode
  href?: string
  className?: string
  disabled?: boolean
  type?: "button" | "submit" | "reset"
}

export function GoldButton({ children, href, className, disabled = false, type = "button" }: GoldButtonProps) {
  const classes = cn("primary-button inline-flex min-h-12 items-center justify-center gap-2 rounded-[5px] px-5 text-sm font-semibold tracking-normal", className)
  const content = <>{children}<ArrowUpRight aria-hidden="true" className="size-4" /></>

  if (href) return <Link href={href} aria-disabled={disabled || undefined} className={cn(classes, disabled && "pointer-events-none opacity-50")}>{content}</Link>
  return <button type={type} disabled={disabled} className={classes}>{content}</button>
}

export default GoldButton
