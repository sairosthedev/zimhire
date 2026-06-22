import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Hero } from "@/components/landing/hero"
import {
  Stats,
  Modules,
  Audiences,
  HowItWorks,
  CTA,
} from "@/components/landing/sections"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Stats />
        <Modules />
        <Audiences />
        <HowItWorks />
        <CTA />
      </main>
      <SiteFooter />
    </div>
  )
}
