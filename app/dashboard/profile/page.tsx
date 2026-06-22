import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { ProfileForm } from "@/components/dashboard/profile-form"

export default function ProfilePage() {
  return (
    <DashboardShell>
      <div className="mx-auto max-w-5xl">
        <h1 className="text-2xl font-bold tracking-tight">My profile</h1>
        <p className="mt-1 text-muted-foreground">
          Keep your profile up to date to improve AI match scores.
        </p>
        <div className="mt-6">
          <ProfileForm />
        </div>
      </div>
    </DashboardShell>
  )
}
