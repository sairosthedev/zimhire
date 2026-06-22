"use client"

import Link from "next/link"
import { BookOpen, Check, Play } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useCourseEnrollments } from "@/hooks/use-course-enrollments"
import { courses, getCourse } from "@/lib/mock-data"

export function MyCourses() {
  const { enrollments, ready, advance } = useCourseEnrollments()

  if (!ready) {
    return <p className="text-muted-foreground">Loading your courses...</p>
  }

  if (enrollments.length === 0) {
    return (
      <Card className="flex flex-col items-center gap-4 p-12 text-center">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <BookOpen className="size-7" />
        </span>
        <div>
          <p className="font-semibold text-foreground">No courses yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Browse the Learning Hub and enrol in a course to start building skills.
          </p>
        </div>
        <Button asChild>
          <Link href="/learning">Browse courses</Link>
        </Button>
      </Card>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {enrollments.map((enrollment) => {
        const course = getCourse(enrollment.courseId)
        if (!course) return null

        const complete = enrollment.progress >= 100

        return (
          <Card key={enrollment.courseId} className="gap-0 p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{course.category}</Badge>
                  {complete && (
                    <Badge className="bg-primary/10 text-primary">Completed</Badge>
                  )}
                </div>
                <h3 className="mt-2 text-lg font-semibold">{course.title}</h3>
                <p className="text-sm text-muted-foreground">{course.provider}</p>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href={`/learning/${course.id}`}>View course</Link>
              </Button>
            </div>

            <div className="mt-4">
              <div className="mb-1 flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {enrollment.completedModules} of {course.modules.length} modules complete
                </span>
                <span className="font-semibold text-primary">{enrollment.progress}%</span>
              </div>
              <Progress value={enrollment.progress} className="h-2" />
            </div>

            <ul className="mt-4 flex flex-col gap-2">
              {course.modules.map((module, i) => {
                const done = i < enrollment.completedModules
                const isNext = i === enrollment.completedModules && !complete
                return (
                  <li
                    key={module}
                    className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2.5 text-sm"
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={
                          done
                            ? "text-primary"
                            : "text-muted-foreground"
                        }
                      >
                        {done ? <Check className="size-4" /> : `${i + 1}.`}
                      </span>
                      <span className={done ? "text-foreground" : "text-muted-foreground"}>
                        {module}
                      </span>
                    </span>
                    {isNext && (
                      <Button
                        size="sm"
                        onClick={() => advance(course.id, course.modules.length)}
                      >
                        <Play className="size-3.5" />
                        Complete
                      </Button>
                    )}
                  </li>
                )
              })}
            </ul>
          </Card>
        )
      })}
    </div>
  )
}
