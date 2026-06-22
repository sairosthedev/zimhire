"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Check, Clock, Star, Award, BookOpen } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { EnrollButton } from "@/components/learning/enroll-button"
import { useCourseEnrollments } from "@/hooks/use-course-enrollments"
import { type Course } from "@/lib/mock-data"

export function CourseDetail({
  course,
}: {
  course: Course
}) {
  const router = useRouter()
  const { ready, isEnrolled, getProgress } = useCourseEnrollments()
  const enrolled = ready && isEnrolled(course.id)
  const progress = getProgress(course.id)

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="border-b border-border bg-secondary/30">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <Link
              href="/learning"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              All courses
            </Link>

            <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">{course.category}</Badge>
                  <Badge variant="outline">{course.level}</Badge>
                  {course.certificate && (
                    <Badge className="bg-primary/10 text-primary">
                      <Award className="mr-1 size-3" />
                      Certificate included
                    </Badge>
                  )}
                </div>
                <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  {course.title}
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">{course.provider}</p>
                <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Clock className="size-4" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Star className="size-4 fill-primary text-primary" />
                    {course.rating} rating
                  </span>
                  <span>{course.enrolled.toLocaleString()} learners enrolled</span>
                </div>
              </div>

              <Card className="w-full max-w-sm gap-0 p-6">
                {enrolled && progress ? (
                  <>
                    <p className="text-sm font-medium text-foreground">Your progress</p>
                    <div className="mt-2 flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        {progress.completedModules} of {course.modules.length} modules
                      </span>
                      <span className="font-semibold text-primary">{progress.progress}%</span>
                    </div>
                    <Progress value={progress.progress} className="mt-2" />
                    <Button className="mt-4 w-full" asChild>
                      <Link href="/dashboard/courses">
                        <BookOpen className="size-4" />
                        Go to my courses
                      </Link>
                    </Button>
                  </>
                ) : (
                  <>
                    <p className="text-sm text-muted-foreground">
                      Free to enrol. Learn at your own pace and earn a certificate on completion.
                    </p>
                    <EnrollButton courseId={course.id} className="mt-4 w-full" size="lg" />
                  </>
                )}
              </Card>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
            <section>
              <h2 className="text-xl font-semibold">About this course</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {course.description}
              </p>

              <h2 className="mt-10 text-xl font-semibold">What you&apos;ll learn</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {course.modules.map((module, i) => {
                  const done = progress && i < progress.completedModules
                  return (
                    <li
                      key={module}
                      className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3"
                    >
                      <span
                        className={
                          done
                            ? "flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary"
                            : "flex size-8 items-center justify-center rounded-full bg-secondary text-sm font-medium text-muted-foreground"
                        }
                      >
                        {done ? <Check className="size-4" /> : i + 1}
                      </span>
                      <span className={done ? "text-foreground" : "text-muted-foreground"}>
                        {module}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </section>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <Card className="gap-0 p-5">
                <h3 className="font-semibold">Course includes</h3>
                <ul className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
                  <li>{course.modules.length} video modules</li>
                  <li>{course.duration} of content</li>
                  <li>Mobile and desktop access</li>
                  {course.certificate && <li>Verified digital certificate</li>}
                </ul>
                {!enrolled && (
                  <Button
                    variant="outline"
                    className="mt-4 w-full"
                    onClick={() => router.push("/register")}
                  >
                    Create account to save progress
                  </Button>
                )}
              </Card>
            </aside>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
