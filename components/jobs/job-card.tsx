import Link from "next/link"
import { MapPin, Clock, Users, BadgeCheck, Wifi } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { type Job, formatSalary, timeAgo } from "@/lib/mock-data"

export function JobCard({ job }: { job: Job }) {
  return (
    <Link href={`/jobs/${job.id}`} className="group block">
      <Card className="gap-0 p-5 transition-all group-hover:border-primary/40 group-hover:shadow-md">
        <div className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-sm font-bold text-foreground">
            {job.companyInitials}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="truncate font-semibold text-foreground group-hover:text-primary">
                  {job.title}
                </h3>
                <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  {job.company}
                  {job.verified && (
                    <BadgeCheck className="size-3.5 text-primary" aria-label="Verified employer" />
                  )}
                </p>
              </div>
              <Badge variant="secondary" className="shrink-0">
                {job.type}
              </Badge>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <MapPin className="size-3.5" />
                {job.location}
              </span>
              {job.remote && (
                <span className="flex items-center gap-1">
                  <Wifi className="size-3.5" />
                  Remote
                </span>
              )}
              <span className="flex items-center gap-1">
                <Clock className="size-3.5" />
                {timeAgo(job.postedDays)}
              </span>
              <span className="flex items-center gap-1">
                <Users className="size-3.5" />
                {job.applicants} applicants
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-foreground">
                {formatSalary(job)}
              </span>
              <div className="hidden flex-wrap gap-1.5 sm:flex">
                {job.skills.slice(0, 3).map((s) => (
                  <span
                    key={s}
                    className="rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  )
}
