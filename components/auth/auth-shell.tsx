import type { ReactNode } from "react"
import { BadgeCheck, Brain, FileText } from "lucide-react"
import { Brand } from "@/components/brand"

const highlights = [
  { icon: FileText, text: "AI-generated CVs that pass ATS screening" },
  { icon: Brain, text: "Smart matching to the right opportunities" },
  { icon: BadgeCheck, text: "Verified employers and job listings" },
]

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle: string
  children: ReactNode
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden flex-col justify-between bg-primary p-12 text-primary-foreground lg:flex">
        <Brand href="/" className="[&_*]:text-primary-foreground" />
        <div>
          <h2 className="text-balance text-3xl font-bold leading-tight">
            Africa&apos;s intelligent employment operating system.
          </h2>
          <ul className="mt-8 flex flex-col gap-4">
            {highlights.map((h) => (
              <li key={h.text} className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg bg-primary-foreground/15">
                  <h.icon className="size-4.5" />
                </span>
                <span className="text-sm text-primary-foreground/90">
                  {h.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-primary-foreground/70">
          Umsebenzi · Basa — connecting talent with opportunity.
        </p>
      </div>

      {/* Form panel */}
      <div className="flex flex-col items-center justify-center px-4 py-12 sm:px-6">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Brand href="/" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {title}
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  )
}
