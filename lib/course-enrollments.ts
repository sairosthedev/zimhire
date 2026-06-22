export type CourseEnrollment = {
  courseId: string
  enrolledAt: string
  progress: number
  completedModules: number
}

const STORAGE_KEY = "zimhire-course-enrollments"

export function readEnrollments(): CourseEnrollment[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as CourseEnrollment[]
  } catch {
    return []
  }
}

export function writeEnrollments(enrollments: CourseEnrollment[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(enrollments))
}

export function enrollInCourse(courseId: string): CourseEnrollment[] {
  const existing = readEnrollments()
  if (existing.some((e) => e.courseId === courseId)) return existing

  const next: CourseEnrollment[] = [
    ...existing,
    {
      courseId,
      enrolledAt: new Date().toISOString(),
      progress: 0,
      completedModules: 0,
    },
  ]
  writeEnrollments(next)
  return next
}

export function isEnrolledInCourse(courseId: string): boolean {
  return readEnrollments().some((e) => e.courseId === courseId)
}

export function getEnrollment(courseId: string): CourseEnrollment | undefined {
  return readEnrollments().find((e) => e.courseId === courseId)
}

export function advanceCourseProgress(
  courseId: string,
  totalModules: number,
): CourseEnrollment | undefined {
  const enrollments = readEnrollments()
  const index = enrollments.findIndex((e) => e.courseId === courseId)
  if (index === -1) return undefined

  const current = enrollments[index]
  const completedModules = Math.min(current.completedModules + 1, totalModules)
  const progress = Math.round((completedModules / totalModules) * 100)

  const updated: CourseEnrollment = {
    ...current,
    completedModules,
    progress,
  }

  const next = [...enrollments]
  next[index] = updated
  writeEnrollments(next)
  return updated
}
