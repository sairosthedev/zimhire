"use client"

import { useMemo, useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { salaryData, JOB_CATEGORIES } from "@/lib/mock-data"
import { Search, TrendingUp, TrendingDown, Minus } from "lucide-react"

const trendIcons = {
  up: TrendingUp,
  down: TrendingDown,
  stable: Minus,
}

export function SalaryBrowser() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("all")

  const filtered = useMemo(() => {
    return salaryData.filter((s) => {
      const q = query.trim().toLowerCase()
      const matchesQuery = !q || s.role.toLowerCase().includes(q)
      const matchesCategory = category === "all" || s.category === category
      return matchesQuery && matchesCategory
    })
  }, [query, category])

  return (
    <>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by role..."
            className="pl-9"
          />
        </div>
        <Select value={category} onValueChange={(value) => setCategory(value ?? "all")}>
          <SelectTrigger className="w-full sm:w-56">
            <SelectValue placeholder="Category" />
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

      <div className="grid gap-3">
        {filtered.map((s) => {
          const Trend = trendIcons[s.trend]
          return (
            <Card key={s.role} className="flex-row flex-wrap items-center justify-between gap-4 p-5">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-semibold">{s.role}</p>
                  <Badge variant="secondary">{s.category}</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  Median: {s.currency} {s.median.toLocaleString()}/mo
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold">
                  {s.currency} {s.min.toLocaleString()}–{s.max.toLocaleString()}
                </p>
                <p className="mt-0.5 flex items-center justify-end gap-1 text-xs text-muted-foreground">
                  <Trend className="size-3.5" />
                  {s.trend === "up" ? "Rising" : s.trend === "down" ? "Declining" : "Stable"}
                </p>
              </div>
            </Card>
          )
        })}
      </div>
    </>
  )
}
