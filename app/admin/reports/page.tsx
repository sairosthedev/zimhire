import { AdminShell } from "@/components/admin/admin-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const metrics = [
  { label: "New registrations (30d)", value: 1840, target: 2000 },
  { label: "Jobs posted (30d)", value: 412, target: 500 },
  { label: "Applications submitted (30d)", value: 12840, target: 15000 },
  { label: "Employer verification rate", value: 94, target: 100, percent: true },
]

const topCategories = [
  { name: "Technology", jobs: 312, applications: 4200 },
  { name: "Finance & Accounting", jobs: 198, applications: 3100 },
  { name: "Healthcare", jobs: 156, applications: 2400 },
  { name: "Sales & Marketing", jobs: 134, applications: 2800 },
  { name: "Engineering", jobs: 98, applications: 1500 },
]

export default function AdminReportsPage() {
  return (
    <AdminShell>
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Reports & analytics</h1>
        <p className="mt-1 text-muted-foreground">
          Employment trends, platform usage and labour market intelligence.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {metrics.map((m) => {
          const pct = m.percent ? m.value : Math.round((m.value / m.target) * 100)
          return (
            <Card key={m.label}>
              <CardContent className="p-5">
                <p className="text-sm text-muted-foreground">{m.label}</p>
                <p className="mt-1 text-3xl font-semibold">
                  {m.percent ? `${m.value}%` : m.value.toLocaleString()}
                </p>
                <Progress value={pct} className="mt-3" />
                <p className="mt-1 text-xs text-muted-foreground">
                  {pct}% of monthly target
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Top job categories</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {topCategories.map((c) => (
            <div key={c.name} className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-medium">{c.name}</p>
                <p className="text-sm text-muted-foreground">
                  {c.jobs} jobs · {c.applications.toLocaleString()} applications
                </p>
              </div>
              <div className="w-32">
                <Progress value={(c.applications / 4200) * 100} className="h-2" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Harare", share: "42%" },
          { label: "Bulawayo", share: "18%" },
          { label: "Remote", share: "24%" },
        ].map((loc) => (
          <Card key={loc.label}>
            <CardContent className="p-5 text-center">
              <p className="text-2xl font-semibold">{loc.share}</p>
              <p className="text-sm text-muted-foreground">Jobs in {loc.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </AdminShell>
  )
}
