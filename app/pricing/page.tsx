import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    desc: "For job seekers getting started.",
    features: [
      "Create profile & CV",
      "Apply to jobs",
      "AI CV builder (5/month)",
      "Basic job matching",
    ],
    cta: "Get started",
    href: "/register",
    highlighted: false,
  },
  {
    name: "Employer Starter",
    price: "$49",
    period: "/month",
    desc: "For SMEs posting their first roles.",
    features: [
      "3 active job posts",
      "AI candidate ranking",
      "Applicant messaging",
      "Basic analytics",
    ],
    cta: "Start hiring",
    href: "/register",
    highlighted: false,
  },
  {
    name: "Employer Pro",
    price: "$149",
    period: "/month",
    desc: "For growing teams hiring at scale.",
    features: [
      "Unlimited job posts",
      "Priority listing",
      "Advanced AI matching",
      "Team accounts",
      "Full analytics",
    ],
    cta: "Go Pro",
    href: "/register",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For corporates, NGOs and government.",
    features: [
      "Dedicated account manager",
      "API access",
      "Custom integrations",
      "Bulk recruitment",
      "Labour market reports",
    ],
    cta: "Contact sales",
    href: "/contact",
    highlighted: false,
  },
]

export default function PricingPage() {
  return (
    <MarketingLayout
      title="Pricing"
      subtitle="Simple, transparent plans for job seekers and employers."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={`gap-0 p-6 ${plan.highlighted ? "border-primary ring-2 ring-primary/20" : ""}`}
          >
            {plan.highlighted && (
              <span className="mb-3 w-fit rounded-full bg-primary px-3 py-0.5 text-xs font-medium text-primary-foreground">
                Most popular
              </span>
            )}
            <h3 className="text-lg font-semibold">{plan.name}</h3>
            <div className="mt-2">
              <span className="text-3xl font-bold">{plan.price}</span>
              <span className="text-muted-foreground">{plan.period}</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{plan.desc}</p>
            <ul className="mt-5 flex flex-col gap-2">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  {f}
                </li>
              ))}
            </ul>
            <Button
              className="mt-6 w-full"
              variant={plan.highlighted ? "default" : "outline"}
              asChild
            >
              <Link href={plan.href}>{plan.cta}</Link>
            </Button>
          </Card>
        ))}
      </div>
    </MarketingLayout>
  )
}
