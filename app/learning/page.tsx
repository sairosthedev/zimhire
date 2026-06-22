import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { courses } from "@/lib/mock-data"
import { Clock, Users, Star, Award } from "lucide-react"

export default function LearningPage() {
  return (
    <MarketingLayout
      title="Learning Hub"
      subtitle="Build in-demand skills with courses and earn verified digital certificates."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <Card key={course.id} className="gap-0 p-5">
            <Badge variant="secondary" className="w-fit">
              {course.category}
            </Badge>
            <h3 className="mt-3 font-semibold text-foreground">{course.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{course.provider}</p>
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
            <div className="mt-4 flex items-center justify-between">
              <Badge variant="outline">{course.level}</Badge>
              {course.certificate && (
                <span className="flex items-center gap-1 text-xs text-primary">
                  <Award className="size-3.5" />
                  Certificate
                </span>
              )}
            </div>
            <Button className="mt-4 w-full" variant="outline" asChild>
              <Link href="/register">Enrol free</Link>
            </Button>
          </Card>
        ))}
      </div>
    </MarketingLayout>
  )
}
