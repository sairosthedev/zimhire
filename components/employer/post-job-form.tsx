"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { JOB_CATEGORIES, LOCATIONS } from "@/lib/mock-data"
import { CheckCircle2, Plus, X } from "lucide-react"

const jobTypes = ["Full-time", "Part-time", "Contract", "Internship", "Remote"]

export function PostJobForm() {
  const [skills, setSkills] = useState<string[]>(["React", "TypeScript"])
  const [skillInput, setSkillInput] = useState("")
  const [submitted, setSubmitted] = useState(false)

  function addSkill() {
    const value = skillInput.trim()
    if (value && !skills.includes(value)) {
      setSkills((prev) => [...prev, value])
    }
    setSkillInput("")
  }

  if (submitted) {
    return (
      <Card className="mx-auto max-w-xl">
        <CardContent className="flex flex-col items-center gap-4 py-12 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CheckCircle2 className="size-7" />
          </span>
          <div>
            <h2 className="text-xl font-semibold">Job posted successfully</h2>
            <p className="mt-1 text-muted-foreground">
              Your listing is now live and being matched to candidates by our AI engine. This is a prototype, so no
              data is saved yet.
            </p>
          </div>
          <Button onClick={() => setSubmitted(false)}>Post another job</Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setSubmitted(true)
      }}
      className="grid gap-6 lg:grid-cols-3"
    >
      <div className="flex flex-col gap-6 lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Role details</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="title">Job title</Label>
              <Input id="title" placeholder="e.g. Senior Frontend Engineer" required />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label>Category</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {JOB_CATEGORIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label>Employment type</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {jobTypes.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label>Location</Label>
              <Select required>
                <SelectTrigger>
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  {LOCATIONS.map((l) => (
                    <SelectItem key={l} value={l}>
                      {l}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Description</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="description">About the role</Label>
              <Textarea
                id="description"
                rows={6}
                placeholder="Describe the responsibilities, team, and what success looks like..."
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Required skills</Label>
              <div className="flex gap-2">
                <Input
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      addSkill()
                    }
                  }}
                  placeholder="Add a skill and press Enter"
                />
                <Button type="button" variant="outline" onClick={addSkill}>
                  <Plus className="size-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {skills.map((s) => (
                  <Badge key={s} variant="secondary" className="gap-1">
                    {s}
                    <button
                      type="button"
                      onClick={() => setSkills((prev) => prev.filter((x) => x !== s))}
                      aria-label={`Remove ${s}`}
                    >
                      <X className="size-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Compensation</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-2">
                <Label htmlFor="min">Min (USD)</Label>
                <Input id="min" type="number" placeholder="1500" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="max">Max (USD)</Label>
                <Input id="max" type="number" placeholder="3000" />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Listings with salary ranges receive up to 2x more qualified applicants.
            </p>
          </CardContent>
        </Card>

        <Card className="border-primary/30 bg-primary/5">
          <CardContent className="flex flex-col gap-3 p-5">
            <p className="text-sm font-medium">AI matching enabled</p>
            <p className="text-sm text-muted-foreground">
              Once posted, ZimHire ranks every applicant by fit and surfaces your strongest candidates first.
            </p>
          </CardContent>
        </Card>

        <Button type="submit" size="lg" className="w-full">
          Publish job
        </Button>
      </div>
    </form>
  )
}
