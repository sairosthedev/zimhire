import Link from "next/link"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { applications, timeAgo } from "@/lib/mock-data"

const statusStyles: Record<string, string> = {
  Applied: "bg-secondary text-secondary-foreground",
  Reviewed: "bg-chart-3/15 text-foreground",
  Shortlisted: "bg-primary/15 text-primary",
  Interview: "bg-accent/25 text-accent-foreground",
  Rejected: "bg-destructive/10 text-destructive",
}

export default function ApplicationsPage() {
  return (
    <DashboardShell>
      <div className="mx-auto max-w-4xl">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          My applications
        </h1>
        <p className="mt-1 text-muted-foreground">
          Track the status of every job you&apos;ve applied to.
        </p>

        <Card className="mt-6 gap-0 divide-y divide-border p-0">
          {applications.map((app) => (
            <Link
              key={app.id}
              href={`/jobs/${app.jobId}`}
              className="flex items-center justify-between gap-4 p-5 transition-colors hover:bg-secondary/50"
            >
              <div className="min-w-0">
                <p className="truncate font-medium text-foreground">
                  {app.jobTitle}
                </p>
                <p className="truncate text-sm text-muted-foreground">
                  {app.company} · Applied {timeAgo(app.appliedDays).toLowerCase()}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="hidden text-right sm:block">
                  <div className="text-sm font-semibold text-primary">
                    {app.matchScore}%
                  </div>
                  <div className="text-xs text-muted-foreground">match</div>
                </div>
                <Badge className={statusStyles[app.status]}>{app.status}</Badge>
              </div>
            </Link>
          ))}
        </Card>
      </div>
    </DashboardShell>
  )
}
