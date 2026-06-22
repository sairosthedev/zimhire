"use client"

import { useMemo, useState } from "react"
import { Search, MapPin, SlidersHorizontal, X } from "lucide-react"
import { JobCard } from "@/components/jobs/job-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { jobs, JOB_CATEGORIES, LOCATIONS } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship", "Freelance"]

export function JobsBrowser({
  initialQuery = "",
  initialLocation = "",
}: {
  initialQuery?: string
  initialLocation?: string
}) {
  const [query, setQuery] = useState(initialQuery)
  const [location, setLocation] = useState(initialLocation || "all")
  const [category, setCategory] = useState("all")
  const [type, setType] = useState("all")
  const [remoteOnly, setRemoteOnly] = useState(false)
  const [sort, setSort] = useState("recent")
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filtered = useMemo(() => {
    const result = jobs.filter((job) => {
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.skills.some((s) => s.toLowerCase().includes(q))
      const matchesLocation =
        location === "all" || job.location === location
      const matchesCategory = category === "all" || job.category === category
      const matchesType = type === "all" || job.type === type
      const matchesRemote = !remoteOnly || job.remote
      return (
        matchesQuery &&
        matchesLocation &&
        matchesCategory &&
        matchesType &&
        matchesRemote
      )
    })

    if (sort === "recent") {
      result.sort((a, b) => a.postedDays - b.postedDays)
    } else if (sort === "salary") {
      result.sort((a, b) => b.salaryMax - a.salaryMax)
    } else if (sort === "applicants") {
      result.sort((a, b) => b.applicants - a.applicants)
    }
    return result
  }, [query, location, category, type, remoteOnly, sort])

  const activeFilters =
    (location !== "all" ? 1 : 0) +
    (category !== "all" ? 1 : 0) +
    (type !== "all" ? 1 : 0) +
    (remoteOnly ? 1 : 0)

  function clearFilters() {
    setLocation("all")
    setCategory("all")
    setType("all")
    setRemoteOnly(false)
  }

  return (
    <div>
      {/* Search bar */}
      <div className="rounded-2xl border border-border bg-card p-2 shadow-sm">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-2 px-3">
            <Search className="size-5 shrink-0 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Job title, company or skill"
              className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
          <div className="hidden h-8 w-px bg-border sm:block" />
          <div className="flex flex-1 items-center gap-2 px-3">
            <MapPin className="size-5 shrink-0 text-muted-foreground" />
            <Select value={location} onValueChange={(value) => setLocation(value ?? "all")}>
              <SelectTrigger className="h-11 w-full border-0 bg-transparent px-0 shadow-none focus-visible:ring-0">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All locations</SelectItem>
                {LOCATIONS.map((l) => (
                  <SelectItem key={l} value={l}>
                    {l}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button
            variant="outline"
            className="sm:hidden"
            onClick={() => setFiltersOpen((v) => !v)}
          >
            <SlidersHorizontal className="size-4" />
            Filters{activeFilters > 0 ? ` (${activeFilters})` : ""}
          </Button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[260px_1fr]">
        {/* Filters sidebar */}
        <aside
          className={cn(
            "flex-col gap-6 lg:flex",
            filtersOpen ? "flex" : "hidden",
          )}
        >
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-foreground">Filters</h2>
              {activeFilters > 0 && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                  <X className="size-3" /> Clear
                </button>
              )}
            </div>

            <div className="mt-4 flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label>Category</Label>
                <Select value={category} onValueChange={(value) => setCategory(value ?? "all")}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All categories</SelectItem>
                    {JOB_CATEGORIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-2">
                <Label>Job type</Label>
                <Select value={type} onValueChange={(value) => setType(value ?? "all")}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All types</SelectItem>
                    {JOB_TYPES.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
                <input
                  type="checkbox"
                  checked={remoteOnly}
                  onChange={(e) => setRemoteOnly(e.target.checked)}
                  className="size-4 accent-primary"
                />
                Remote only
              </label>
            </div>
          </div>
        </aside>

        {/* Results */}
        <div>
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">
                {filtered.length}
              </span>{" "}
              {filtered.length === 1 ? "job" : "jobs"} found
            </p>
            <Select value={sort} onValueChange={(value) => setSort(value ?? "recent")}>
              <SelectTrigger className="w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Most recent</SelectItem>
                <SelectItem value="salary">Highest salary</SelectItem>
                <SelectItem value="applicants">Most popular</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {filtered.length > 0 ? (
            <div className="flex flex-col gap-4">
              {filtered.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border p-12 text-center">
              <p className="font-medium text-foreground">No jobs found</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Try adjusting your search or filters.
              </p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setQuery("")
                  clearFilters()
                }}
              >
                Reset all
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
