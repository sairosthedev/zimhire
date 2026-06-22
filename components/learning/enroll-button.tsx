"use client"

import Link from "next/link"
import { useState } from "react"
import { Check, Loader2, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCourseEnrollments } from "@/hooks/use-course-enrollments"

export function EnrollButton({
  courseId,
  className,
  size = "default",
}: {
  courseId: string
  className?: string
  size?: "default" | "lg"
}) {
  const { ready, isEnrolled, enroll } = useCourseEnrollments()
  const [loading, setLoading] = useState(false)
  const enrolled = ready && isEnrolled(courseId)

  function handleEnroll() {
    setLoading(true)
    enroll(courseId)
    setTimeout(() => setLoading(false), 400)
  }

  if (!ready) {
    return (
      <Button className={className} size={size} disabled>
        <Loader2 className="size-4 animate-spin" />
        Loading...
      </Button>
    )
  }

  if (enrolled) {
    return (
      <Button className={className} size={size} variant="outline" asChild>
        <Link href="/dashboard/courses">
          <Play className="size-4" />
          Continue learning
        </Link>
      </Button>
    )
  }

  return (
    <Button className={className} size={size} onClick={handleEnroll} disabled={loading}>
      {loading ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <Check className="size-4" />
      )}
      {loading ? "Enrolling..." : "Enrol free"}
    </Button>
  )
}
