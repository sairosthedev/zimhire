import Link from "next/link"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <MarketingLayout
      title="About ZimHire"
      subtitle="Umsebenzi · Basa — Africa's intelligent employment operating system."
    >
      <div className="mx-auto max-w-3xl space-y-8">
        <section className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            ZimHire is an AI-powered employment ecosystem built for Zimbabwe and scalable
            across Africa. We connect job seekers, employers, recruitment agencies,
            universities, government institutions, freelancers and informal workers through
            one intelligent platform.
          </p>
          <p>
            Unlike traditional job portals, ZimHire goes beyond listings. We help candidates
            build professional profiles with AI, generate ATS-optimised CVs, complete skills
            assessments, receive career recommendations, and apply from web, mobile, USSD or
            WhatsApp.
          </p>
          <p>
            Our long-term vision is to become Africa&apos;s largest verified talent ecosystem —
            where every skill is recognised, every opportunity is real, and every hire is smarter.
          </p>
        </section>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { value: "120k+", label: "Job seekers" },
            { value: "3,400+", label: "Verified employers" },
            { value: "18k", label: "Jobs monthly" },
          ].map((s) => (
            <Card key={s.label} className="p-5 text-center">
              <p className="text-2xl font-bold text-primary">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </Card>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/register">Join ZimHire</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/contact">Contact us</Link>
          </Button>
        </div>
      </div>
    </MarketingLayout>
  )
}
