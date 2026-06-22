import Link from "next/link"
import {
  FileText,
  Briefcase,
  Brain,
  GraduationCap,
  MessageSquare,
  ShieldCheck,
  TrendingUp,
  Users,
  Building2,
  UserSearch,
  School,
  Landmark,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function Stats() {
  const stats = [
    { value: "120k+", label: "Active job seekers" },
    { value: "3,400+", label: "Verified employers" },
    { value: "18k", label: "Jobs posted monthly" },
    { value: "94%", label: "Match accuracy" },
  ]
  return (
    <section className="border-b border-border bg-card">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((s) => (
          <div key={s.label} className="px-2 py-8 text-center sm:px-6">
            <div className="text-3xl font-bold text-foreground sm:text-4xl">
              {s.value}
            </div>
            <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

const modules = [
  {
    icon: FileText,
    title: "AI CV Builder",
    desc: "Generate ATS-optimised CVs and cover letters tailored to each role in minutes.",
  },
  {
    icon: Brain,
    title: "Smart Matching",
    desc: "Our engine scores how well you fit each job and surfaces the best opportunities.",
  },
  {
    icon: Briefcase,
    title: "Job Marketplace",
    desc: "Search jobs, internships, gigs and freelance work from verified employers.",
  },
  {
    icon: MessageSquare,
    title: "AI Career Coach",
    desc: "Get personalised career guidance, interview prep and skill-gap analysis.",
  },
  {
    icon: GraduationCap,
    title: "Learning Hub",
    desc: "Build in-demand skills with courses and earn verified digital certificates.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Profiles",
    desc: "Skills, credentials and employers are verified to fight fake job adverts.",
  },
]

export function Modules() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything you need to build a career
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            One platform that goes beyond a job board, combining AI recruitment,
            career development and skills verification.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <Card
              key={m.title}
              className="group gap-0 p-6 transition-colors hover:border-primary/40"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <m.icon className="size-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                {m.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {m.desc}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

const audiences = [
  {
    icon: Users,
    title: "Job Seekers",
    points: ["AI CV & profile", "Smart job matches", "Track applications"],
    href: "/dashboard",
  },
  {
    icon: Building2,
    title: "Employers",
    points: ["Post jobs", "AI candidate ranking", "Hiring analytics"],
    href: "/employer",
  },
  {
    icon: UserSearch,
    title: "Recruiters",
    points: ["Talent pools", "Candidate sourcing", "Client management"],
    href: "/employer",
  },
  {
    icon: School,
    title: "Universities",
    points: ["Student placement", "Attachment monitoring", "Graduate tracking"],
    href: "/contact",
  },
  {
    icon: Landmark,
    title: "Government",
    points: ["Labour reports", "Employment stats", "Skills database"],
    href: "/contact",
  },
  {
    icon: TrendingUp,
    title: "Freelancers",
    points: ["Gig marketplace", "Portfolio profiles", "Secure payments"],
    href: "/jobs",
  },
]

export function Audiences() {
  return (
    <section className="border-y border-border bg-secondary/40 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Built for everyone in the employment ecosystem
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            From students to corporates, recruiters to government — ZimHire
            serves the whole market.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((a) => (
            <Link key={a.title} href={a.href} className="group">
              <Card className="h-full gap-0 p-6 transition-all group-hover:-translate-y-1 group-hover:shadow-md">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-accent/20 text-accent-foreground">
                    <a.icon className="size-5" />
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">
                    {a.title}
                  </h3>
                </div>
                <ul className="mt-4 flex flex-col gap-2">
                  {a.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <span className="size-1.5 rounded-full bg-primary" />
                      {p}
                    </li>
                  ))}
                </ul>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Explore
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Create your profile",
      desc: "Sign up and let AI build a standout CV and professional profile in minutes.",
    },
    {
      step: "02",
      title: "Get matched",
      desc: "Our engine scores your fit and recommends jobs aligned to your skills and goals.",
    },
    {
      step: "03",
      title: "Apply & get hired",
      desc: "Apply in one click, track your status and prepare with the AI interview coach.",
    },
  ]
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            How ZimHire works
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Three simple steps from sign up to your next opportunity.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.step} className="relative">
              <span className="text-5xl font-bold text-primary/20">
                {s.step}
              </span>
              <h3 className="mt-2 text-xl font-semibold text-foreground">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CTA() {
  return (
    <section className="px-4 pb-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-primary px-6 py-16 text-center sm:px-12">
        <h2 className="text-balance text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
          Ready to find your next opportunity?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-lg text-primary-foreground/80">
          Join thousands of Zimbabweans building their careers with AI. It&apos;s
          free to get started.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button size="lg" variant="secondary" asChild>
            <Link href="/register">Create free account</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            <Link href="/employer">I&apos;m hiring</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
