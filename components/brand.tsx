import Link from "next/link"
import { cn } from "@/lib/utils"

export function Brand({
  className,
  href = "/",
  showTagline = false,
}: {
  className?: string
  href?: string
  showTagline?: boolean
}) {
  return (
    <Link href={href} className={cn("flex items-center gap-2.5", className)} aria-label="ZimHire home">
      <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="size-5"
          aria-hidden="true"
        >
          <path
            d="M4 7h16M4 7v11a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V7M4 7l2.5-3h11L20 7M9 11h6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-lg font-bold tracking-tight text-foreground">
          Zim<span className="text-primary">Hire</span>
        </span>
        {showTagline && (
          <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            Umsebenzi · Basa
          </span>
        )}
      </span>
    </Link>
  )
}
