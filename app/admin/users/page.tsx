import { AdminShell } from "@/components/admin/admin-shell"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { adminUsers } from "@/lib/mock-data"

const statusStyles: Record<string, string> = {
  Active: "bg-primary/10 text-primary",
  Pending: "bg-accent/20 text-accent-foreground",
  Suspended: "bg-destructive/10 text-destructive",
}

export default function AdminUsersPage() {
  return (
    <AdminShell>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">User management</h1>
          <p className="mt-1 text-muted-foreground">
            Manage accounts, roles and verification status.
          </p>
        </div>
        <Button variant="outline">Export users</Button>
      </div>

      <Card className="mt-6 gap-0 divide-y divide-border p-0">
        <div className="hidden grid-cols-[1fr_1fr_auto_auto_auto] gap-4 px-5 py-3 text-xs font-medium text-muted-foreground sm:grid">
          <span>Name</span>
          <span>Email</span>
          <span>Role</span>
          <span>Status</span>
          <span>Actions</span>
        </div>
        {adminUsers.map((u) => (
          <div
            key={u.id}
            className="flex flex-col gap-3 px-5 py-4 sm:grid sm:grid-cols-[1fr_1fr_auto_auto_auto] sm:items-center sm:gap-4"
          >
            <div>
              <p className="font-medium">{u.name}</p>
              <p className="text-xs text-muted-foreground sm:hidden">{u.email}</p>
            </div>
            <p className="hidden truncate text-sm text-muted-foreground sm:block">{u.email}</p>
            <Badge variant="secondary">{u.role}</Badge>
            <Badge variant="secondary" className={statusStyles[u.status]}>
              {u.status}
            </Badge>
            <div className="flex gap-2">
              {u.status === "Pending" && (
                <Button size="sm" variant="outline">
                  Verify
                </Button>
              )}
              {u.status === "Suspended" ? (
                <Button size="sm" variant="outline">
                  Reinstate
                </Button>
              ) : (
                <Button size="sm" variant="ghost">
                  Suspend
                </Button>
              )}
            </div>
          </div>
        ))}
      </Card>
    </AdminShell>
  )
}
