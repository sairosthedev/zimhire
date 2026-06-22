import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { JobsBrowser } from "@/components/jobs/jobs-browser"

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; location?: string }>
}) {
  const { q = "", location = "" } = await searchParams

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="border-b border-border bg-secondary/40">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Find your next opportunity
            </h1>
            <p className="mt-2 text-muted-foreground">
              Browse verified jobs, internships and freelance work across
              Zimbabwe.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <JobsBrowser initialQuery={q} initialLocation={location} />
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
