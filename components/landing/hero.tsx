import Link from "next/link"
import Image from "next/image"
import {
  Search,
  Globe,
  Smartphone,
  MessageCircle,
  Phone,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { PhoneMockup } from "@/components/landing/phone-mockup"

const channels = [
  { icon: Globe, label: "Web" },
  { icon: Smartphone, label: "Mobile" },
  { icon: Phone, label: "USSD" },
  { icon: MessageCircle, label: "WhatsApp" },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Soft background wash */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,#F4F7F6_0%,#ffffff_45%,#EEF5F1_100%)]" />
      <div className="pointer-events-none absolute -right-32 top-0 h-[600px] w-[600px] rounded-full bg-[#1B4D3E]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
          {/* Copy */}
          <div className="max-w-xl">
            <h1 className="text-pretty text-4xl font-bold leading-[1.1] tracking-tight text-[#1A1A1A] sm:text-5xl lg:text-[3.25rem]">
              Africa&apos;s Intelligent{" "}
              <span className="text-[#2D8A5B]">Employment OS</span>
            </h1>
            <p className="mt-4 text-xl font-semibold text-[#1A1A1A] sm:text-2xl">
              Find work. Hire talent.{" "}
              <span className="font-bold text-[#2D8A5B]">Powered by AI.</span>
            </p>
            <p className="mt-5 text-base leading-relaxed text-[#1A1A1A]/65 sm:text-lg">
              ZimHire connects job seekers, employers and institutions across
              Zimbabwe on one intelligent platform.
            </p>

            {/* Search */}
            <div className="mt-8 rounded-2xl border border-[#E2EAE6] bg-white p-2 shadow-[0_8px_30px_rgba(27,77,62,0.08)]">
              <form
                action="/jobs"
                className="flex flex-col gap-2 sm:flex-row sm:items-center"
              >
                <div className="flex flex-1 items-center gap-2.5 px-3">
                  <Search className="size-5 shrink-0 text-[#1B4D3E]/50" />
                  <input
                    name="q"
                    placeholder="Job title or keyword"
                    className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-[#1A1A1A]/40"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="rounded-xl bg-[#1B4D3E] px-8 hover:bg-[#164032]"
                >
                  Search jobs
                </Button>
              </form>
            </div>

            {/* Channels */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              {channels.map((ch) => (
                <span
                  key={ch.label}
                  className="inline-flex items-center gap-2 text-sm text-[#1A1A1A]/55"
                >
                  <span className="flex size-8 items-center justify-center rounded-lg border border-[#E2EAE6] bg-[#F9FBFA] text-[#1B4D3E]">
                    <ch.icon className="size-4" />
                  </span>
                  {ch.label}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                size="lg"
                className="rounded-full bg-[#1B4D3E] px-8 hover:bg-[#164032]"
                asChild
              >
                <Link href="/register">Get started free</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-[#1B4D3E]/25 bg-transparent text-[#1B4D3E] hover:bg-[#1B4D3E]/5"
                asChild
              >
                <Link href="/employer">I&apos;m hiring</Link>
              </Button>
            </div>
          </div>

          {/* Visual */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              {/* Cityscape backdrop */}
              <div className="absolute inset-0 overflow-hidden rounded-3xl">
                <Image
                  src="/zimhire-brand-reference.png"
                  alt=""
                  fill
                  className="object-cover object-[center_20%] opacity-[0.18] blur-[1px]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-l from-white via-white/80 to-transparent" />
              </div>

              <div className="relative flex justify-center py-6">
                <PhoneMockup />
              </div>

              {/* Floating stat */}
              <div className="absolute bottom-4 left-0 hidden rounded-2xl border border-[#E2EAE6] bg-white/95 p-4 shadow-lg backdrop-blur-sm sm:block">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#1A1A1A]/45">
                  AI Match Score
                </p>
                <p className="mt-1 text-2xl font-bold text-[#2D8A5B]">94%</p>
                <p className="text-xs text-[#1A1A1A]/55">Senior Frontend Engineer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
