import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"

type BrandProps = {
  className?: string
  href?: string
  /** Include the “Find work. Hire talent.” line */
  showTagline?: boolean
  /** icon = Z mark only | onDark = white backing for dark surfaces */
  variant?: "default" | "full" | "icon" | "onDark"
}

export function Brand({
  className,
  href = "/",
  showTagline = false,
  variant = "default",
}: BrandProps) {
  const isFull = variant === "full" || showTagline
  const isIcon = variant === "icon"
  const isOnDark = variant === "onDark"

  if (isIcon) {
    return (
      <Link href={href} className={cn("relative block h-10 w-10 shrink-0", className)} aria-label="ZimHire home">
        <Image
          src="/zimhire-logo.png"
          alt=""
          fill
          sizes="40px"
          className="object-cover object-left"
          style={{ transform: "scale(3.2)", transformOrigin: "left center" }}
        />
      </Link>
    )
  }

  const height = isFull ? "h-[5.75rem] sm:h-24" : "h-[3.75rem] sm:h-16"
  const width = isFull ? "w-[min(100%,20rem)]" : "w-[min(100%,12.5rem)] sm:w-52"

  return (
    <Link
      href={href}
      className={cn(
        "relative block shrink-0 overflow-hidden",
        height,
        width,
        isOnDark && "rounded-xl bg-white px-3 py-2",
        className,
      )}
      aria-label="ZimHire home"
    >
      <Image
        src="/zimhire-logo.png"
        alt="ZimHire — Umsebenzi • Basa"
        fill
        sizes={isFull ? "320px" : "208px"}
        priority
        className="object-contain object-left"
      />
    </Link>
  )
}
