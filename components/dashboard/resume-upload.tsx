"use client"

import { useState } from "react"
import {
  Upload,
  FileText,
  Sparkles,
  Loader2,
  CheckCircle2,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { seekerProfile } from "@/lib/mock-data"

type ScoreResult = {
  overall: number
  ats: number
  content: number
  formatting: number
  suggestions: string[]
}

const mockScore: ScoreResult = {
  overall: 84,
  ats: 88,
  content: 79,
  formatting: 86,
  suggestions: [
    "Add quantified achievements to your most recent role",
    "Include 2–3 more role-specific keywords for frontend positions",
    "Shorten your summary to 2–3 sentences for ATS parsing",
  ],
}

export function ResumeUpload() {
  const [file, setFile] = useState<string | null>("Tatenda_Moyo_CV.pdf")
  const [scoring, setScoring] = useState(false)
  const [score, setScore] = useState<ScoreResult | null>(mockScore)

  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const uploaded = e.target.files?.[0]
    if (uploaded) {
      setFile(uploaded.name)
      setScore(null)
    }
  }

  function runScore() {
    setScoring(true)
    setTimeout(() => {
      setScore(mockScore)
      setScoring(false)
    }, 1500)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Upload resume</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <label className="flex cursor-pointer flex-col items-center gap-4 rounded-2xl border-2 border-dashed border-border p-10 transition-colors hover:border-primary/40 hover:bg-secondary/30">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Upload className="size-7" />
            </span>
            <div className="text-center">
              <p className="font-medium text-foreground">
                Drop your CV here or click to browse
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                PDF, DOC or DOCX — max 5 MB
              </p>
            </div>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              className="sr-only"
              onChange={handleUpload}
            />
          </label>

          {file && (
            <div className="flex items-center gap-3 rounded-xl border border-border bg-secondary/30 p-4">
              <FileText className="size-8 text-primary" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{file}</p>
                <p className="text-xs text-muted-foreground">Uploaded just now</p>
              </div>
            </div>
          )}

          <Button onClick={runScore} disabled={!file || scoring} className="w-full">
            {scoring ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Sparkles className="size-4" />
            )}
            {scoring ? "Analysing..." : "Run AI resume score"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="size-5 text-primary" />
            AI Resume Score
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!score ? (
            <div className="flex flex-col items-center gap-3 py-12 text-center text-muted-foreground">
              <Sparkles className="size-10 text-muted-foreground/40" />
              <p>Upload a resume and run the AI score to see results.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <div className="text-5xl font-bold text-primary">{score.overall}</div>
                <div>
                  <p className="font-medium text-foreground">Overall score</p>
                  <p className="text-sm text-muted-foreground">
                    Target role: {seekerProfile.title}
                  </p>
                </div>
              </div>

              {[
                { label: "ATS compatibility", value: score.ats },
                { label: "Content quality", value: score.content },
                { label: "Formatting", value: score.formatting },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-semibold">{item.value}%</span>
                  </div>
                  <Progress value={item.value} className="h-2" />
                </div>
              ))}

              <div>
                <p className="mb-2 text-sm font-medium">Suggestions</p>
                <ul className="flex flex-col gap-2">
                  {score.suggestions.map((s) => (
                    <li
                      key={s}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <Badge variant="secondary" className="w-fit bg-primary/10 text-primary">
                Strong candidate profile
              </Badge>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
