import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { JobCard } from "@/components/jobs/job-card"
import { jobs } from "@/lib/mock-data"

export default function SavedJobsPage() {
  const saved = [jobs[0], jobs[2], jobs[4]]

  return (
    <DashboardShell>
      <div className="mx-auto max-w-4xl">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Saved jobs
        </h1>
        <p className="mt-1 text-muted-foreground">
          Jobs you&apos;ve bookmarked to apply to later.
        </p>
        <div className="mt-6 flex flex-col gap-4">
          {saved.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </DashboardShell>
  )
}
