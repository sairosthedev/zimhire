import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { ResumeUpload } from "@/components/dashboard/resume-upload"

export default function ResumePage() {
  return (
    <DashboardShell>
      <div className="mx-auto max-w-5xl">
        <h1 className="text-2xl font-bold tracking-tight">Resume & AI score</h1>
        <p className="mt-1 text-muted-foreground">
          Upload your CV and get an ATS compatibility score with improvement tips.
        </p>
        <div className="mt-6">
          <ResumeUpload />
        </div>
      </div>
    </DashboardShell>
  )
}
