import Link from "next/link"
import {
  FileText,
  Search,
  Briefcase,
  BarChart3,
  Users,
  Building2,
  Target,
  Rocket,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"

export function Stats() {
  const stats = [
    { value: "120k+", label: "Active job seekers", icon: Users },
    { value: "3,400+", label: "Verified employers", icon: Building2 },
    { value: "18k", label: "Jobs posted monthly", icon: Briefcase },
    { value: "94%", label: "Match accuracy", icon: Target },
  ]

  return (
    <section className="border-y border-[#E2EAE6] bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[#E2EAE6] lg:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex flex-col items-center gap-3 px-4 py-10 text-center sm:px-8"
          >
            <span className="flex size-12 items-center justify-center rounded-full border border-[#2D8A5B]/20 bg-[#2D8A5B]/8 text-[#1B4D3E]">
              <s.icon className="size-5" strokeWidth={1.75} />
            </span>
            <div>
              <p className="text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-[#1A1A1A]/55">{s.label}</p>
            </div>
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
    desc: "Create ATS-optimised CVs in minutes.",
  },
  {
    icon: Search,
    title: "Smart Matching",
    desc: "AI matches you with the right opportunities.",
  },
  {
    icon: Briefcase,
    title: "Job Marketplace",
    desc: "Find jobs, internships and gigs from verified employers.",
  },
  {
    icon: BarChart3,
    title: "AI Career Coach",
    desc: "Get personalised career advice and interview prep.",
  },
]

export function Modules() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
            Everything you need to build a career
          </h2>
          <p className="mt-3 text-lg text-[#1A1A1A]/60">
            One platform. <span className="font-semibold text-[#2D8A5B]">Powered by AI.</span>
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((m) => (
            <div key={m.title} className="text-center">
              <span className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-[#E2EAE6] bg-[#F9FBFA] text-[#1B4D3E]">
                <m.icon className="size-6" strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 text-lg font-bold text-[#1A1A1A]">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#1A1A1A]/55">
                {m.desc}
              </p>
            </div>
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
      desc: "Sign up and let AI build your CV and profile.",
    },
    {
      step: "02",
      title: "Get matched",
      desc: "We score your fit and recommend the best jobs.",
    },
    {
      step: "03",
      title: "Apply & get hired",
      desc: "Apply in one click and track your progress.",
    },
  ]

  return (
    <section className="bg-[#F4F7F6] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
          How ZimHire works
        </h2>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.step} className="relative text-center">
              {i < steps.length - 1 && (
                <ArrowRight className="absolute top-8 -right-5 hidden size-5 text-[#1B4D3E]/25 md:block" />
              )}
              <span className="text-5xl font-bold text-[#1B4D3E]/15">{s.step}</span>
              <h3 className="mt-2 text-xl font-bold text-[#1A1A1A]">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-[#1A1A1A]/55">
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
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-3xl bg-[#1B4D3E] px-8 py-12 sm:flex-row sm:px-12 sm:py-14">
        <div className="flex items-start gap-5 text-center sm:text-left">
          <span className="hidden size-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white sm:flex">
            <Rocket className="size-7" />
          </span>
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Ready to find your next opportunity?
            </h2>
            <p className="mt-2 max-w-lg text-base text-white/75">
              Join thousands of Zimbabweans building their careers with AI.
            </p>
          </div>
        </div>
        <Button
          size="lg"
          className="shrink-0 rounded-full bg-white px-10 text-base font-semibold text-[#1B4D3E] hover:bg-white/90"
          asChild
        >
          <Link href="/register">It&apos;s free to get started</Link>
        </Button>
      </div>
    </section>
  )
}
