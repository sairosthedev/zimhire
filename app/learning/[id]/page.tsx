import { notFound } from "next/navigation"
import { CourseDetail } from "@/components/learning/course-detail"
import { courses, getCourse } from "@/lib/mock-data"

export function generateStaticParams() {
  return courses.map((c) => ({ id: c.id }))
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const course = getCourse(id)
  if (!course) notFound()

  return <CourseDetail course={course} />
}
