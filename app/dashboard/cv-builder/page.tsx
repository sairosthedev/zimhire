import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { CVBuilder } from "@/components/dashboard/cv-builder"

export default function CVBuilderPage() {
  return (
    <DashboardShell variant="seeker">
      <CVBuilder />
    </DashboardShell>
  )
}
