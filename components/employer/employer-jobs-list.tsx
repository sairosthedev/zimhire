"use client"

import Link from "next/link"
import { MoreHorizontal, Eye, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { employerJobs, timeAgo } from "@/lib/mock-data"

const statusStyles: Record<string, string> = {
  Active: "bg-primary/10 text-primary",
  Closed: "bg-muted text-muted-foreground",
  Draft: "bg-accent/20 text-accent-foreground",
}

export function EmployerJobsList() {
  return (
    <div className="flex flex-col gap-4">
      {employerJobs.map((job) => (
        <Card key={job.id}>
          <CardContent className="flex flex-wrap items-center justify-between gap-4 p-5">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-medium">{job.title}</p>
                <Badge variant="secondary" className={statusStyles[job.status]}>
                  {job.status}
                </Badge>
              </div>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Users className="size-4" />
                  {job.applicants} applicants
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="size-4" />
                  {job.views.toLocaleString()} views
                </span>
                {job.postedDays > 0 && (
                  <span>Posted {timeAgo(job.postedDays).toLowerCase()}</span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              {job.status === "Active" && (
                <Button variant="outline" size="sm" asChild>
                  <Link href="/employer/applicants">View applicants</Link>
                </Button>
              )}
              <Button variant="ghost" size="icon" aria-label="More options">
                <MoreHorizontal className="size-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
