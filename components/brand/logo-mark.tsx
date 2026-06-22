import Image from "next/image"
import { cn } from "@/lib/utils"

/** ZimHire icon mark cropped from the official logo. */
export function LogoMark({
  className,
  size = 40,
}: {
  className?: string
  size?: number
}) {
  return (
    <span
      className={cn("relative inline-block shrink-0 overflow-hidden", className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Image
        src="/zimhire-logo.png"
        alt=""
        fill
        sizes={`${size}px`}
        className="object-cover object-left"
        style={{ transform: "scale(3.2)", transformOrigin: "left center" }}
      />
    </span>
  )
}
