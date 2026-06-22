import Link from "next/link"
import { notFound } from "next/navigation"
import {
  MapPin,
  Globe,
  Users,
  Star,
  BadgeCheck,
  ArrowLeft,
  Building2,
} from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { JobCard } from "@/components/jobs/job-card"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { companies, getCompany, getCompanyJobs } from "@/lib/mock-data"

export function generateStaticParams() {
  return companies.map((c) => ({ id: c.id }))
}

export default async function CompanyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const company = getCompany(id)
  if (!company) notFound()

  const openJobs = getCompanyJobs(company.name)

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="border-b border-border bg-secondary/40">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <Link
              href="/companies"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              All companies
            </Link>
            <div className="mt-6 flex items-start gap-5">
              <span className="flex size-20 items-center justify-center rounded-2xl bg-card text-2xl font-bold shadow-sm ring-1 ring-border">
                {company.initials}
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-3xl font-bold tracking-tight">{company.name}</h1>
                  {company.verified && (
                    <BadgeCheck className="size-6 text-primary" aria-label="Verified" />
                  )}
                </div>
                <p className="mt-1 text-lg text-muted-foreground">{company.industry}</p>
                <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="size-4" />
                    {company.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="size-4" />
                    {company.size} employees
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="size-4 fill-primary text-primary" />
                    {company.rating} ({company.reviewCount} reviews)
                  </span>
                  <span className="flex items-center gap-1">
                    <Building2 className="size-4" />
                    Est. {company.founded}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
            <div>
              <section>
                <h2 className="text-xl font-semibold">About</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {company.description}
                </p>
              </section>

              <section className="mt-8">
                <h2 className="text-xl font-semibold">Benefits</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {company.benefits.map((b) => (
                    <Badge key={b} variant="secondary">
                      {b}
                    </Badge>
                  ))}
                </div>
              </section>

              <section className="mt-10">
                <h2 className="text-xl font-semibold">
                  Open positions ({openJobs.length})
                </h2>
                <div className="mt-4 flex flex-col gap-4">
                  {openJobs.length > 0 ? (
                    openJobs.map((job) => <JobCard key={job.id} job={job} />)
                  ) : (
                    <p className="text-muted-foreground">No open positions right now.</p>
                  )}
                </div>
              </section>
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <Card className="gap-0 p-6">
                <Button className="w-full" asChild>
                  <Link href="/jobs">View all jobs</Link>
                </Button>
                <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                  <Globe className="size-4" />
                  {company.website}
                </div>
                {company.verified && (
                  <p className="mt-4 flex items-center gap-2 text-sm text-primary">
                    <BadgeCheck className="size-4" />
                    Verified employer on ZimHire
                  </p>
                )}
              </Card>
            </aside>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
