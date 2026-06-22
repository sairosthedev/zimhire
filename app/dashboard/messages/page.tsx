import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { MessagesPanel } from "@/components/messaging/messages-panel"

export default function MessagesPage() {
  return (
    <DashboardShell>
      <div className="mx-auto max-w-5xl">
        <h1 className="text-2xl font-bold tracking-tight">Messages</h1>
        <p className="mt-1 text-muted-foreground">
          Chat with employers about your applications.
        </p>
        <div className="mt-6">
          <MessagesPanel variant="seeker" />
        </div>
      </div>
    </DashboardShell>
  )
}
