import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { MyCourses } from "@/components/dashboard/my-courses"

export default function MyCoursesPage() {
  return (
    <DashboardShell>
      <div className="mx-auto max-w-4xl">
        <h1 className="text-2xl font-bold tracking-tight">My courses</h1>
        <p className="mt-1 text-muted-foreground">
          Track your learning progress and complete modules to earn certificates.
        </p>
        <div className="mt-6">
          <MyCourses />
        </div>
      </div>
    </DashboardShell>
  )
}
