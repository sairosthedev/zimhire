import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { assessments } from "@/lib/mock-data"
import { Clock, HelpCircle, Users } from "lucide-react"

const difficultyStyles: Record<string, string> = {
  Easy: "bg-primary/10 text-primary",
  Medium: "bg-accent/20 text-accent-foreground",
  Hard: "bg-destructive/10 text-destructive",
}

export default function AssessmentsPage() {
  return (
    <MarketingLayout
      title="Skills assessments"
      subtitle="Prove your abilities with aptitude, coding and personality tests. Results appear on your profile."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {assessments.map((a) => (
          <Card key={a.id} className="gap-0 p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <Badge variant="secondary">{a.category}</Badge>
                <h3 className="mt-2 font-semibold">{a.title}</h3>
              </div>
              <Badge variant="secondary" className={difficultyStyles[a.difficulty]}>
                {a.difficulty}
              </Badge>
            </div>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="size-4" />
                {a.duration}
              </span>
              <span className="flex items-center gap-1">
                <HelpCircle className="size-4" />
                {a.questions} questions
              </span>
              <span className="flex items-center gap-1">
                <Users className="size-4" />
                {a.completions.toLocaleString()} completed
              </span>
            </div>
            <Button className="mt-4 w-full" asChild>
              <Link href="/register">Start assessment</Link>
            </Button>
          </Card>
        ))}
      </div>
    </MarketingLayout>
  )
}
