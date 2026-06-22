import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { NotificationsList } from "@/components/notifications/notifications-list"

const employer = { name: "Econet Wireless", role: "Employer", initials: "EW" }

export default function EmployerNotificationsPage() {
  return (
    <DashboardShell variant="employer" user={employer}>
      <div className="mx-auto max-w-3xl">
        <NotificationsList />
      </div>
    </DashboardShell>
  )
}
