import Link from "next/link"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { employerJobs, applicants } from "@/lib/mock-data"
import { Briefcase, Users, Eye, Plus, ArrowUpRight, TrendingUp } from "lucide-react"

const employer = { name: "Econet Wireless", role: "Employer", initials: "EW" }

const stats = [
  { label: "Active jobs", value: "2", icon: Briefcase, note: "of 4 total postings" },
  { label: "Total applicants", value: "239", icon: Users, note: "+18 this week" },
  { label: "Profile views", value: "6,140", icon: Eye, note: "+12% vs last month" },
  { label: "Shortlisted", value: "14", icon: TrendingUp, note: "Across all roles" },
]

const statusStyles: Record<string, string> = {
  Active: "bg-primary/10 text-primary",
  Closed: "bg-muted text-muted-foreground",
  Draft: "bg-accent/20 text-accent-foreground",
}

export default function EmployerDashboardPage() {
  return (
    <DashboardShell variant="employer" user={employer}>
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-balance">Welcome back, Econet Wireless</h1>
            <p className="mt-1 text-muted-foreground">Here&apos;s how your hiring is performing today.</p>
          </div>
          <Button asChild>
            <Link href="/employer/post-job">
              <Plus className="size-4" />
              Post a job
            </Link>
          </Button>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="flex flex-col gap-3 p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{s.label}</span>
                <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <s.icon className="size-5" />
                </span>
              </div>
              <div className="text-3xl font-semibold tracking-tight">{s.value}</div>
              <p className="text-xs text-muted-foreground">{s.note}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Your job postings</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/employer/jobs">View all</Link>
            </Button>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {employerJobs.map((job) => (
              <div
                key={job.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-card p-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-medium">{job.title}</p>
                    <Badge variant="secondary" className={statusStyles[job.status]}>
                      {job.status}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {job.applicants} applicants · {job.views.toLocaleString()} views
                    {job.postedDays > 0 ? ` · ${job.postedDays}d ago` : ""}
                  </p>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/employer/applicants">
                    Review
                    <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Top matches</CardTitle>
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              AI ranked
            </Badge>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {applicants.slice(0, 4).map((a) => (
              <div key={a.id} className="flex items-center gap-3 rounded-lg border border-border p-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground">
                  {a.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{a.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{a.title}</p>
                </div>
                <span className="text-sm font-semibold text-primary">{a.matchScore}%</span>
              </div>
            ))}
            <Button variant="outline" className="mt-1 w-full bg-transparent" asChild>
              <Link href="/employer/applicants">See all applicants</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
