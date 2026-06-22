import Link from "next/link"
import { Search, MapPin, Sparkles, BadgeCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:py-24 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <Sparkles className="size-3.5 text-primary" />
            Africa&apos;s Intelligent Employment OS
          </span>
          <h1 className="mt-5 text-pretty text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Find work. Hire talent.{" "}
            <span className="text-primary">Powered by AI.</span>
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            ZimHire connects job seekers, employers, recruiters and institutions
            across Zimbabwe through one intelligent platform. Build your CV with
            AI, get matched to the right jobs, and hire smarter.
          </p>

          {/* Search bar */}
          <div className="mt-8 rounded-2xl border border-border bg-card p-2 shadow-sm">
            <form
              action="/jobs"
              className="flex flex-col gap-2 sm:flex-row sm:items-center"
            >
              <div className="flex flex-1 items-center gap-2 px-3">
                <Search className="size-5 shrink-0 text-muted-foreground" />
                <input
                  name="q"
                  placeholder="Job title or keyword"
                  className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
              </div>
              <div className="hidden h-8 w-px bg-border sm:block" />
              <div className="flex flex-1 items-center gap-2 px-3">
                <MapPin className="size-5 shrink-0 text-muted-foreground" />
                <input
                  name="location"
                  placeholder="City or remote"
                  className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
              </div>
              <Button type="submit" size="lg" className="sm:px-8">
                Search
              </Button>
            </form>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck className="size-4 text-primary" /> Verified employers
            </span>
            <span>Web · Mobile · USSD · WhatsApp</span>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary/20 via-secondary to-accent/20 shadow-xl sm:aspect-[5/4] lg:aspect-[4/5]">
          <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
            <span className="flex size-20 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <Sparkles className="size-10" />
            </span>
            <p className="text-lg font-semibold text-foreground">
              AI-powered careers
            </p>
            <p className="max-w-xs text-sm text-muted-foreground">
              Build your CV, get matched to jobs, and track applications — all in one place.
            </p>
          </div>
        </div>
          {/* Floating match card */}
          <div className="absolute -bottom-4 -left-2 hidden w-56 rounded-2xl border border-border bg-card p-4 shadow-lg sm:block">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">
                AI Match Score
              </span>
              <span className="text-sm font-bold text-primary">94%</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary">
              <div className="h-full w-[94%] rounded-full bg-primary" />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Senior Frontend Engineer
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
