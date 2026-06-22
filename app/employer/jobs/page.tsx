import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { EmployerJobsList } from "@/components/employer/employer-jobs-list"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Plus } from "lucide-react"

const employer = { name: "Econet Wireless", role: "Employer", initials: "EW" }

export default function EmployerJobsPage() {
  return (
    <DashboardShell variant="employer" user={employer}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">My jobs</h1>
          <p className="mt-1 text-muted-foreground">
            Manage all your active, draft and closed listings.
          </p>
        </div>
        <Button asChild>
          <Link href="/employer/post-job">
            <Plus className="size-4" />
            Post a job
          </Link>
        </Button>
      </div>
      <div className="mt-6">
        <EmployerJobsList />
      </div>
    </DashboardShell>
  )
}
