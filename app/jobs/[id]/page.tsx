import Link from "next/link"
import { notFound } from "next/navigation"
import {
  MapPin,
  Clock,
  Users,
  BadgeCheck,
  Wifi,
  Briefcase,
  Banknote,
  ArrowLeft,
  Check,
  Sparkles,
} from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ApplyButton } from "@/components/jobs/apply-button"
import { SaveJobButton } from "@/components/jobs/save-job-button"
import { JobCard } from "@/components/jobs/job-card"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { getJob, jobs, formatSalary, timeAgo } from "@/lib/mock-data"

export function generateStaticParams() {
  return jobs.map((j) => ({ id: j.id }))
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const job = getJob(id)
  if (!job) notFound()

  const related = jobs
    .filter((j) => j.id !== job.id && j.category === job.category)
    .slice(0, 2)

  const meta = [
    { icon: MapPin, label: job.location },
    { icon: Briefcase, label: job.type },
    { icon: Banknote, label: formatSalary(job) },
    { icon: Clock, label: timeAgo(job.postedDays) },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to jobs
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_320px]">
            {/* Main */}
            <div>
              <div className="flex items-start gap-4">
                <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-secondary text-lg font-bold text-foreground">
                  {job.companyInitials}
                </span>
                <div className="min-w-0">
                  <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {job.title}
                  </h1>
                  <p className="mt-1 flex items-center gap-1.5 text-muted-foreground">
                    {job.company}
                    {job.verified && (
                      <span className="inline-flex items-center gap-1 text-sm text-primary">
                        <BadgeCheck className="size-4" /> Verified
                      </span>
                    )}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {meta.map((m) => (
                  <span
                    key={m.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground"
                  >
                    <m.icon className="size-4" />
                    {m.label}
                  </span>
                ))}
                {job.remote && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground">
                    <Wifi className="size-4" /> Remote
                  </span>
                )}
              </div>

              <Separator className="my-8" />

              <section>
                <h2 className="text-lg font-semibold text-foreground">
                  About the role
                </h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {job.description}
                </p>
              </section>

              <Section title="Responsibilities" items={job.responsibilities} />
              <Section title="Requirements" items={job.requirements} />

              <section className="mt-8">
                <h2 className="text-lg font-semibold text-foreground">
                  Benefits
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {job.benefits.map((b) => (
                    <Badge key={b} variant="secondary">
                      {b}
                    </Badge>
                  ))}
                </div>
              </section>

              <section className="mt-8">
                <h2 className="text-lg font-semibold text-foreground">
                  Skills
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {job.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-md bg-secondary px-2.5 py-1 text-sm text-secondary-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <Card className="gap-0 p-6">
                <div className="rounded-xl bg-primary/5 p-4">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                      <Sparkles className="size-4 text-primary" />
                      AI Match Score
                    </span>
                    <span className="text-lg font-bold text-primary">87%</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <div className="h-full w-[87%] rounded-full bg-primary" />
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Strong fit based on your profile and skills.
                  </p>
                </div>

                <div className="mt-5 flex flex-col gap-2">
                  <ApplyButton className="w-full" />
                  <SaveJobButton className="w-full" />
                </div>

                <Separator className="my-5" />

                <div className="flex flex-col gap-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Applicants</span>
                    <span className="flex items-center gap-1 font-medium text-foreground">
                      <Users className="size-4" />
                      {job.applicants}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Category</span>
                    <span className="font-medium text-foreground">
                      {job.category}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Posted</span>
                    <span className="font-medium text-foreground">
                      {timeAgo(job.postedDays)}
                    </span>
                  </div>
                </div>
              </Card>
            </aside>
          </div>

          {related.length > 0 && (
            <section className="mt-14">
              <h2 className="text-xl font-bold text-foreground">
                Similar jobs
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {related.map((j) => (
                  <JobCard key={j.id} job={j} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      <ul className="mt-3 flex flex-col gap-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-muted-foreground">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" />
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
