"use client"

import { useState } from "react"
import {
  Sparkles,
  Loader2,
  FileText,
  Mail,
  Check,
  Copy,
  AlertCircle,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

type CVResult = {
  summary: string
  experienceBullets: string[]
  skills: string[]
  coverLetter: string
}

const initialForm = {
  fullName: "",
  targetRole: "",
  currentRole: "",
  yearsExperience: "",
  keySkills: "",
  achievements: "",
}

export function CVBuilder() {
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<CVResult | null>(null)
  const [copied, setCopied] = useState<string | null>(null)

  function update(key: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function generate(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    setResult(null)
    try {
      const res = await fetch("/api/cv-builder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error || "Something went wrong.")
      }
      setResult((await res.json()) as CVResult)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  function copy(text: string, key: string) {
    navigator.clipboard.writeText(text)
    setCopied(key)
    setTimeout(() => setCopied(null), 1500)
  }

  const canSubmit = form.fullName.trim() && form.targetRole.trim()

  return (
    <div className="grid gap-6 lg:grid-cols-[400px_1fr]">
      {/* Form */}
      <Card className="gap-0 p-6 lg:sticky lg:top-24 lg:self-start">
        <div className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Sparkles className="size-4" />
          </span>
          <h2 className="font-semibold text-foreground">Your details</h2>
        </div>
        <form onSubmit={generate} className="mt-5 flex flex-col gap-4">
          <Field label="Full name" required>
            <Input
              value={form.fullName}
              onChange={(e) => update("fullName", e.target.value)}
              placeholder="Tatenda Moyo"
              required
            />
          </Field>
          <Field label="Target role" required>
            <Input
              value={form.targetRole}
              onChange={(e) => update("targetRole", e.target.value)}
              placeholder="Senior Frontend Engineer"
              required
            />
          </Field>
          <Field label="Current / most recent role">
            <Input
              value={form.currentRole}
              onChange={(e) => update("currentRole", e.target.value)}
              placeholder="Frontend Developer at Sasai"
            />
          </Field>
          <Field label="Years of experience">
            <Input
              value={form.yearsExperience}
              onChange={(e) => update("yearsExperience", e.target.value)}
              placeholder="5"
              inputMode="numeric"
            />
          </Field>
          <Field label="Key skills">
            <Input
              value={form.keySkills}
              onChange={(e) => update("keySkills", e.target.value)}
              placeholder="React, TypeScript, Next.js"
            />
          </Field>
          <Field label="Notable achievements">
            <Textarea
              value={form.achievements}
              onChange={(e) => update("achievements", e.target.value)}
              placeholder="Led a team of 4, improved page load by 40%..."
              rows={4}
            />
          </Field>
          <Button type="submit" disabled={!canSubmit || loading} className="mt-1">
            {loading ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Sparkles className="size-4" />
            )}
            {loading ? "Generating..." : "Generate with AI"}
          </Button>
        </form>
      </Card>

      {/* Output */}
      <div>
        {error && (
          <Card className="mb-4 flex-row items-center gap-3 border-destructive/30 bg-destructive/5 p-4">
            <AlertCircle className="size-5 shrink-0 text-destructive" />
            <p className="text-sm text-destructive">{error}</p>
          </Card>
        )}

        {!result && !loading && !error && (
          <Card className="flex h-full min-h-[400px] flex-col items-center justify-center p-10 text-center">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-muted-foreground">
              <FileText className="size-7" />
            </span>
            <h3 className="mt-4 font-semibold text-foreground">
              Your AI-generated CV will appear here
            </h3>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Fill in your details and let AI craft a tailored professional
              summary, achievement bullets, skills and a cover letter.
            </p>
          </Card>
        )}

        {loading && (
          <Card className="flex h-full min-h-[400px] flex-col items-center justify-center p-10 text-center">
            <Loader2 className="size-8 animate-spin text-primary" />
            <p className="mt-4 text-sm text-muted-foreground">
              Crafting your tailored CV content...
            </p>
          </Card>
        )}

        {result && (
          <Tabs defaultValue="cv">
            <TabsList>
              <TabsTrigger value="cv">
                <FileText className="size-4" />
                CV Content
              </TabsTrigger>
              <TabsTrigger value="cover">
                <Mail className="size-4" />
                Cover Letter
              </TabsTrigger>
            </TabsList>

            <TabsContent value="cv" className="mt-4 flex flex-col gap-4">
              <OutputCard
                title="Professional summary"
                onCopy={() => copy(result.summary, "summary")}
                copied={copied === "summary"}
              >
                <p className="leading-relaxed text-muted-foreground">
                  {result.summary}
                </p>
              </OutputCard>

              <OutputCard
                title="Experience highlights"
                onCopy={() =>
                  copy(result.experienceBullets.join("\n"), "bullets")
                }
                copied={copied === "bullets"}
              >
                <ul className="flex flex-col gap-2.5">
                  {result.experienceBullets.map((b, i) => (
                    <li key={i} className="flex gap-2.5 text-muted-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span className="leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>
              </OutputCard>

              <OutputCard
                title="Skills"
                onCopy={() => copy(result.skills.join(", "), "skills")}
                copied={copied === "skills"}
              >
                <div className="flex flex-wrap gap-2">
                  {result.skills.map((s) => (
                    <Badge key={s} variant="secondary">
                      {s}
                    </Badge>
                  ))}
                </div>
              </OutputCard>
            </TabsContent>

            <TabsContent value="cover" className="mt-4">
              <OutputCard
                title="Cover letter"
                onCopy={() => copy(result.coverLetter, "cover")}
                copied={copied === "cover"}
              >
                <div className="whitespace-pre-wrap leading-relaxed text-muted-foreground">
                  {result.coverLetter}
                </div>
              </OutputCard>
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  )
}

function Field({
  label,
  required,
  children,
}: {
  label: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label>
        {label}
        {required && <span className="text-primary"> *</span>}
      </Label>
      {children}
    </div>
  )
}

function OutputCard({
  title,
  onCopy,
  copied,
  children,
}: {
  title: string
  onCopy: () => void
  copied: boolean
  children: React.ReactNode
}) {
  return (
    <Card className="gap-0 p-6">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold text-foreground">{title}</h3>
        <Button variant="ghost" size="sm" onClick={onCopy}>
          {copied ? (
            <Check className="size-4 text-primary" />
          ) : (
            <Copy className="size-4" />
          )}
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
      {children}
    </Card>
  )
}
