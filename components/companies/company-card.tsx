import Link from "next/link"
import { MapPin, BadgeCheck, Star, Briefcase } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { type Company } from "@/lib/mock-data"

export function CompanyCard({ company }: { company: Company }) {
  return (
    <Link href={`/companies/${company.id}`} className="group block">
      <Card className="gap-0 p-5 transition-all group-hover:border-primary/40 group-hover:shadow-md">
        <div className="flex items-start gap-4">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-secondary text-base font-bold text-foreground">
            {company.initials}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-foreground group-hover:text-primary">
                  {company.name}
                </h3>
                <p className="text-sm text-muted-foreground">{company.industry}</p>
              </div>
              {company.verified && (
                <BadgeCheck className="size-5 shrink-0 text-primary" aria-label="Verified" />
              )}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <MapPin className="size-3.5" />
                {company.location}
              </span>
              <span className="flex items-center gap-1">
                <Star className="size-3.5 fill-primary text-primary" />
                {company.rating} ({company.reviewCount})
              </span>
              <span className="flex items-center gap-1">
                <Briefcase className="size-3.5" />
                {company.openJobs} open jobs
              </span>
            </div>
            <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
              {company.description}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {company.benefits.slice(0, 3).map((b) => (
                <Badge key={b} variant="secondary" className="font-normal">
                  {b}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </Link>
  )
}
