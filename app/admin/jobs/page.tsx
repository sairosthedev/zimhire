import { AdminShell } from "@/components/admin/admin-shell"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { adminJobs, timeAgo } from "@/lib/mock-data"

const statusStyles: Record<string, string> = {
  Active: "bg-primary/10 text-primary",
  Pending: "bg-accent/20 text-accent-foreground",
  Flagged: "bg-destructive/10 text-destructive",
  Closed: "bg-muted text-muted-foreground",
}

export default function AdminJobsPage() {
  return (
    <AdminShell>
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Job moderation</h1>
        <p className="mt-1 text-muted-foreground">
          Review, approve or remove job listings across the platform.
        </p>
      </div>

      <Card className="mt-6 gap-0 divide-y divide-border p-0">
        {adminJobs.map((j) => (
          <div
            key={j.id}
            className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
          >
            <div className="min-w-0">
              <p className="font-medium">{j.title}</p>
              <p className="text-sm text-muted-foreground">
                {j.company} · {j.applicants} applicants
                {j.postedDays > 0 ? ` · ${timeAgo(j.postedDays).toLowerCase()}` : ""}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className={statusStyles[j.status]}>
                {j.status}
              </Badge>
              {j.status === "Flagged" && (
                <>
                  <Button size="sm" variant="destructive">Remove</Button>
                  <Button size="sm" variant="outline">Dismiss</Button>
                </>
              )}
              {j.status === "Pending" && (
                <>
                  <Button size="sm">Approve</Button>
                  <Button size="sm" variant="outline">Reject</Button>
                </>
              )}
              {j.status === "Active" && (
                <Button size="sm" variant="ghost">Flag</Button>
              )}
            </div>
          </div>
        ))}
      </Card>
    </AdminShell>
  )
}
