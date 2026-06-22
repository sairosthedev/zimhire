import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { CompanyProfileForm } from "@/components/employer/company-profile-form"

const employer = { name: "Econet Wireless", role: "Employer", initials: "EW" }

export default function EmployerCompanyPage() {
  return (
    <DashboardShell variant="employer" user={employer}>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Company profile</h1>
        <p className="mt-1 text-muted-foreground">
          Your public company page shown to job seekers.
        </p>
      </div>
      <div className="mt-6">
        <CompanyProfileForm />
      </div>
    </DashboardShell>
  )
}
