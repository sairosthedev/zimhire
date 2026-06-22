import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { MessagesPanel } from "@/components/messaging/messages-panel"

const employer = { name: "Econet Wireless", role: "Employer", initials: "EW" }

export default function EmployerMessagesPage() {
  return (
    <DashboardShell variant="employer" user={employer}>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Messages</h1>
        <p className="mt-1 text-muted-foreground">
          Communicate with candidates about their applications.
        </p>
      </div>
      <div className="mt-6">
        <MessagesPanel variant="employer" />
      </div>
    </DashboardShell>
  )
}
