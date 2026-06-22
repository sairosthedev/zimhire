"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { applicants, type Applicant } from "@/lib/mock-data"
import { MapPin, Briefcase, MessageSquare } from "lucide-react"

const filters = ["All", "New", "Reviewed", "Shortlisted", "Interview"] as const
type Filter = (typeof filters)[number]

const statusStyles: Record<Applicant["status"], string> = {
  New: "bg-accent/20 text-accent-foreground",
  Reviewed: "bg-secondary text-secondary-foreground",
  Shortlisted: "bg-primary/10 text-primary",
  Interview: "bg-chart-3/15 text-chart-3",
}

export function ApplicantsBoard() {
  const [filter, setFilter] = useState<Filter>("All")
  const visible = filter === "All" ? applicants : applicants.filter((a) => a.status === filter)

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const count = f === "All" ? applicants.length : applicants.filter((a) => a.status === f).length
          return (
            <Button
              key={f}
              size="sm"
              variant={filter === f ? "default" : "outline"}
              onClick={() => setFilter(f)}
              className={filter === f ? "" : "bg-transparent"}
            >
              {f}
              <span className="ml-1 text-xs opacity-70">{count}</span>
            </Button>
          )
        })}
      </div>

      <div className="grid gap-4">
        {visible.map((a) => (
          <Card key={a.id}>
            <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary text-base font-semibold text-secondary-foreground">
                {a.initials}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium">{a.name}</p>
                  <Badge variant="secondary" className={statusStyles[a.status]}>
                    {a.status}
                  </Badge>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">{a.title}</p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="size-3.5" />
                    {a.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="size-3.5" />
                    {a.experience}
                  </span>
                  <span>Applied for {a.appliedFor}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {a.skills.map((s) => (
                    <Badge key={s} variant="outline" className="font-normal">
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-stretch gap-3 sm:w-44">
                <div>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">AI match</span>
                    <span className="font-semibold text-primary">{a.matchScore}%</span>
                  </div>
                  <Progress value={a.matchScore} className="h-2" />
                </div>
                <Button size="sm" variant="outline" className="bg-transparent" asChild>
                  <Link href="/employer/messages">
                    <MessageSquare className="size-4" />
                    Message
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
