import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { NotificationsList } from "@/components/notifications/notifications-list"

export default function NotificationsPage() {
  return (
    <DashboardShell>
      <div className="mx-auto max-w-3xl">
        <NotificationsList />
      </div>
    </DashboardShell>
  )
}
