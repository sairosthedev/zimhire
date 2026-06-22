import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Hero } from "@/components/landing/hero"
import { Stats, Modules, HowItWorks, CTA } from "@/components/landing/sections"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Stats />
        <Modules />
        <HowItWorks />
        <CTA />
      </main>
      <SiteFooter />
    </div>
  )
}
