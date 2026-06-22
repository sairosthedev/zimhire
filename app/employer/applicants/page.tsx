import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { ApplicantsBoard } from "@/components/employer/applicants-board"

const employer = { name: "Econet Wireless", role: "Employer", initials: "EW" }

export default function ApplicantsPage() {
  return (
    <DashboardShell variant="employer" user={employer}>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-balance">Applicants</h1>
        <p className="mt-1 text-muted-foreground">
          Candidates ranked by AI fit across all your active roles.
        </p>
      </div>
      <div className="mt-6">
        <ApplicantsBoard />
      </div>
    </DashboardShell>
  )
}
