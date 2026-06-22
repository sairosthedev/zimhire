import Link from "next/link"
import {
  FileText,
  Send,
  Eye,
  Sparkles,
  ArrowRight,
  TrendingUp,
} from "lucide-react"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { JobCard } from "@/components/jobs/job-card"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { jobs, applications } from "@/lib/mock-data"

const stats = [
  { label: "Applications", value: "4", icon: Send },
  { label: "Profile views", value: "128", icon: Eye },
  { label: "Interviews", value: "1", icon: TrendingUp },
]

const statusStyles: Record<string, string> = {
  Applied: "bg-secondary text-secondary-foreground",
  Reviewed: "bg-chart-3/15 text-foreground",
  Shortlisted: "bg-primary/15 text-primary",
  Interview: "bg-accent/25 text-accent-foreground",
  Rejected: "bg-destructive/10 text-destructive",
}

export default function DashboardPage() {
  const recommended = jobs.slice(0, 3)

  return (
    <DashboardShell>
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Welcome back, Tatenda
          </h1>
          <p className="text-muted-foreground">
            Here&apos;s what&apos;s happening with your job search.
          </p>
        </div>

        {/* Stats */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <Card key={s.label} className="flex-row items-center gap-4 p-5">
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <s.icon className="size-5" />
              </span>
              <div>
                <div className="text-2xl font-bold text-foreground">
                  {s.value}
                </div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </div>
            </Card>
          ))}
        </div>

        {/* Profile completeness + CV builder */}
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <Card className="gap-0 p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-foreground">
                Profile strength
              </h2>
              <span className="text-sm font-semibold text-primary">72%</span>
            </div>
            <Progress value={72} className="mt-3" />
            <p className="mt-3 text-sm text-muted-foreground">
              Add work experience and a profile photo to reach 100% and rank
              higher with employers.
            </p>
            <Button variant="outline" className="mt-4 w-fit" asChild>
              <Link href="/dashboard/profile">Complete profile</Link>
            </Button>
          </Card>

          <Card className="gap-0 border-primary/30 bg-primary/5 p-6">
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Sparkles className="size-5" />
            </span>
            <h2 className="mt-4 font-semibold text-foreground">
              AI CV Builder
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Generate an ATS-optimised CV tailored to the roles you want in
              minutes.
            </p>
            <Button className="mt-4 w-fit" asChild>
              <Link href="/dashboard/cv-builder">
                <FileText className="size-4" />
                Build my CV
              </Link>
            </Button>
          </Card>
        </div>

        {/* Recent applications */}
        <section className="mt-8">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">
              Recent applications
            </h2>
            <Link
              href="/dashboard/applications"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              View all <ArrowRight className="size-4" />
            </Link>
          </div>
          <Card className="mt-4 gap-0 divide-y divide-border p-0">
            {applications.map((app) => (
              <div
                key={app.id}
                className="flex items-center justify-between gap-4 p-4"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-foreground">
                    {app.jobTitle}
                  </p>
                  <p className="truncate text-sm text-muted-foreground">
                    {app.company}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="hidden text-sm text-muted-foreground sm:inline">
                    {app.matchScore}% match
                  </span>
                  <Badge className={statusStyles[app.status]}>
                    {app.status}
                  </Badge>
                </div>
              </div>
            ))}
          </Card>
        </section>

        {/* Recommended */}
        <section className="mt-8">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">
              Recommended for you
            </h2>
            <Link
              href="/jobs"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              Browse all <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-4 flex flex-col gap-4">
            {recommended.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </section>
      </div>
    </DashboardShell>
  )
}
