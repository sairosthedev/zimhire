"use client"

import { useState } from "react"
import { CheckCircle2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { BadgeCheck } from "lucide-react"

const company = {
  name: "Econet Wireless",
  industry: "Telecommunications",
  location: "Harare",
  size: "5,000+",
  website: "econet.co.zw",
  description:
    "Econet is Zimbabwe's leading mobile network operator. We connect millions of people and businesses through innovative telecom and fintech solutions.",
  benefits: ["Medical aid", "Pension", "Staff airtime", "13th cheque", "Training programmes"],
}

export function CompanyProfileForm() {
  const [form, setForm] = useState(company)
  const [saved, setSaved] = useState(false)

  function update(key: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [key]: value }))
    setSaved(false)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaved(true)
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-3">
      <div className="flex flex-col gap-6 lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Company details</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="name">Company name</Label>
              <Input
                id="name"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="industry">Industry</Label>
                <Input
                  id="industry"
                  value={form.industry}
                  onChange={(e) => update("industry", e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="size">Company size</Label>
                <Input
                  id="size"
                  value={form.size}
                  onChange={(e) => update("size", e.target.value)}
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="location">Head office</Label>
                <Input
                  id="location"
                  value={form.location}
                  onChange={(e) => update("location", e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  value={form.website}
                  onChange={(e) => update("website", e.target.value)}
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="description">About the company</Label>
              <Textarea
                id="description"
                rows={5}
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-6">
        <Card className="border-primary/30 bg-primary/5">
          <CardContent className="flex flex-col gap-3 p-5">
            <div className="flex items-center gap-2 text-primary">
              <BadgeCheck className="size-5" />
              <span className="font-medium">Verified employer</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your company is verified. Verified employers receive 3x more applications.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Benefits offered</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {form.benefits.map((b) => (
              <Badge key={b} variant="secondary">
                {b}
              </Badge>
            ))}
          </CardContent>
        </Card>

        <Button type="submit" size="lg">
          Save company profile
        </Button>

        {saved && (
          <div className="flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm text-primary">
            <CheckCircle2 className="size-5 shrink-0" />
            Company profile saved (prototype).
          </div>
        )}
      </div>
    </form>
  )
}
