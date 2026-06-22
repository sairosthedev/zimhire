import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { CourseCard } from "@/components/learning/course-card"
import { courses } from "@/lib/mock-data"

export default function LearningPage() {
  return (
    <MarketingLayout
      title="Learning Hub"
      subtitle="Build in-demand skills with courses and earn verified digital certificates."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </MarketingLayout>
  )
}
