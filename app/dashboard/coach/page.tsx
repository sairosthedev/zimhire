import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { CareerCoach } from "@/components/dashboard/career-coach"

export default function CoachPage() {
  return (
    <DashboardShell>
      <div className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-bold tracking-tight">AI Career Coach</h1>
        <p className="mt-1 text-muted-foreground">
          Get personalised career guidance, interview prep and skill-gap advice.
        </p>
        <div className="mt-6">
          <CareerCoach />
        </div>
      </div>
    </DashboardShell>
  )
}
