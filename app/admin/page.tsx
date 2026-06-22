import Link from "next/link"
import { AdminShell } from "@/components/admin/admin-shell"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { adminUsers, adminJobs } from "@/lib/mock-data"
import { Users, Briefcase, AlertTriangle, ShieldCheck, ArrowRight } from "lucide-react"

const stats = [
  { label: "Total users", value: "12,480", icon: Users, change: "+8% this month" },
  { label: "Active jobs", value: "1,842", icon: Briefcase, change: "+124 this week" },
  { label: "Flagged listings", value: "7", icon: AlertTriangle, change: "Needs review" },
  { label: "Verified employers", value: "3,412", icon: ShieldCheck, change: "94% of active" },
]

export default function AdminDashboardPage() {
  const pendingUsers = adminUsers.filter((u) => u.status === "Pending")
  const flaggedJobs = adminJobs.filter((j) => j.status === "Flagged" || j.status === "Pending")

  return (
    <AdminShell>
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Admin dashboard</h1>
        <p className="mt-1 text-muted-foreground">
          Platform overview, moderation and system health.
        </p>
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
              <div className="text-3xl font-semibold">{s.value}</div>
              <p className="text-xs text-muted-foreground">{s.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 className="font-semibold">Pending verifications</h2>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/users">View all</Link>
            </Button>
          </div>
          <CardContent className="flex flex-col gap-3 p-0">
            {pendingUsers.map((u) => (
              <div key={u.id} className="flex items-center justify-between border-b border-border px-5 py-3 last:border-0">
                <div>
                  <p className="font-medium">{u.name}</p>
                  <p className="text-sm text-muted-foreground">{u.role} · {u.email}</p>
                </div>
                <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                  Pending
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 className="font-semibold">Moderation queue</h2>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/jobs">View all</Link>
            </Button>
          </div>
          <CardContent className="flex flex-col gap-3 p-0">
            {flaggedJobs.map((j) => (
              <div key={j.id} className="flex items-center justify-between border-b border-border px-5 py-3 last:border-0">
                <div className="min-w-0">
                  <p className="truncate font-medium">{j.title}</p>
                  <p className="text-sm text-muted-foreground">{j.company}</p>
                </div>
                <Badge
                  variant="secondary"
                  className={
                    j.status === "Flagged"
                      ? "bg-destructive/10 text-destructive"
                      : "bg-accent/20 text-accent-foreground"
                  }
                >
                  {j.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardContent className="flex flex-wrap items-center justify-between gap-4 p-5">
          <div>
            <p className="font-medium">Platform reports</p>
            <p className="text-sm text-muted-foreground">
              Employment analytics, labour market trends and audit logs.
            </p>
          </div>
          <Button asChild>
            <Link href="/admin/reports">
              View reports
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </AdminShell>
  )
}
