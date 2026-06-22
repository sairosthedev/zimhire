import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { PostJobForm } from "@/components/employer/post-job-form"

const employer = { name: "Econet Wireless", role: "Employer", initials: "EW" }

export default function PostJobPage() {
  return (
    <DashboardShell variant="employer" user={employer}>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-balance">Post a new job</h1>
        <p className="mt-1 text-muted-foreground">
          Create a listing and let our AI engine match it to the best candidates.
        </p>
      </div>
      <div className="mt-6">
        <PostJobForm />
      </div>
    </DashboardShell>
  )
}
