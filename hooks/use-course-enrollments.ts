"use client"

import { useCallback, useEffect, useState } from "react"
import {
  type CourseEnrollment,
  readEnrollments,
  enrollInCourse,
  advanceCourseProgress,
} from "@/lib/course-enrollments"

export function useCourseEnrollments() {
  const [enrollments, setEnrollments] = useState<CourseEnrollment[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setEnrollments(readEnrollments())
    setReady(true)
  }, [])

  const enroll = useCallback((courseId: string) => {
    const next = enrollInCourse(courseId)
    setEnrollments(next)
    return next
  }, [])

  const advance = useCallback((courseId: string, totalModules: number) => {
    const updated = advanceCourseProgress(courseId, totalModules)
    if (updated) setEnrollments(readEnrollments())
    return updated
  }, [])

  const isEnrolled = useCallback(
    (courseId: string) => enrollments.some((e) => e.courseId === courseId),
    [enrollments],
  )

  const getProgress = useCallback(
    (courseId: string) => enrollments.find((e) => e.courseId === courseId),
    [enrollments],
  )

  return { enrollments, ready, enroll, advance, isEnrolled, getProgress }
}
