"use client"

import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { EnrollButton } from "@/components/learning/enroll-button"
import { useCourseEnrollments } from "@/hooks/use-course-enrollments"
import { type Course } from "@/lib/mock-data"
import { Clock, Users, Star, Award } from "lucide-react"

export function CourseCard({ course }: { course: Course }) {
  const { ready, isEnrolled, getProgress } = useCourseEnrollments()
  const enrolled = ready && isEnrolled(course.id)
  const progress = getProgress(course.id)

  return (
    <Card className="flex h-full flex-col gap-0 p-5">
      <div className="flex items-start justify-between gap-2">
        <Badge variant="secondary" className="w-fit">
          {course.category}
        </Badge>
        {enrolled && (
          <Badge className="bg-primary/10 text-primary">Enrolled</Badge>
        )}
      </div>

      <Link href={`/learning/${course.id}`} className="group mt-3 block">
        <h3 className="font-semibold text-foreground group-hover:text-primary">
          {course.title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">{course.provider}</p>
      </Link>

      <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <Clock className="size-3.5" />
          {course.duration}
        </span>
        <span className="flex items-center gap-1">
          <Users className="size-3.5" />
          {course.enrolled.toLocaleString()} enrolled
        </span>
        <span className="flex items-center gap-1">
          <Star className="size-3.5 fill-primary text-primary" />
          {course.rating}
        </span>
      </div>

      {enrolled && progress && (
        <div className="mt-4">
          <div className="mb-1 flex justify-between text-xs">
            <span className="text-muted-foreground">Your progress</span>
            <span className="font-medium text-primary">{progress.progress}%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${progress.progress}%` }}
            />
          </div>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between">
        <Badge variant="outline">{course.level}</Badge>
        {course.certificate && (
          <span className="flex items-center gap-1 text-xs text-primary">
            <Award className="size-3.5" />
            Certificate
          </span>
        )}
      </div>

      <div className="mt-auto pt-4">
        <EnrollButton courseId={course.id} className="w-full" />
      </div>
    </Card>
  )
}
