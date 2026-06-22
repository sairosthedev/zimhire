import Link from "next/link"
import { Brand } from "@/components/brand"

const columns = [
  {
    title: "Job Seekers",
    links: [
      { label: "Browse Jobs", href: "/jobs" },
      { label: "AI CV Builder", href: "/dashboard/cv-builder" },
      { label: "My Dashboard", href: "/dashboard" },
      { label: "Career Coach", href: "/dashboard/coach" },
    ],
  },
  {
    title: "Employers",
    links: [
      { label: "Post a Job", href: "/employer/post-job" },
      { label: "Employer Dashboard", href: "/employer" },
      { label: "Browse Companies", href: "/companies" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Learning Hub", href: "/learning" },
      { label: "Skills Assessments", href: "/assessments" },
      { label: "Salary Intelligence", href: "/salary" },
      { label: "Admin Portal", href: "/admin" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/jobs" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Brand showTagline />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Africa&apos;s intelligent employment operating system. Connecting
              talent with opportunity across Zimbabwe and beyond.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-foreground">
                {col.title}
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} ZimHire. All rights reserved.</p>
          <p>Built for Zimbabwe. Scalable across Africa.</p>
        </div>
      </div>
    </footer>
  )
}
