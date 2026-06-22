"use client"

import { useState } from "react"
import { Send, Sparkles, Loader2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

type ChatMessage = { role: "user" | "assistant"; content: string }

const starters = [
  "What skills should I develop for a senior frontend role?",
  "How do I prepare for a technical interview?",
  "Help me negotiate my salary in Zimbabwe",
  "Review my career path — I'm a frontend engineer with 6 years experience",
]

const mockReplies: Record<string, string> = {
  default:
    "Based on the Zimbabwean tech market, I'd recommend focusing on system design, mentoring experience, and modern frameworks like Next.js and React Server Components. Employers like Sasai and Econet value candidates who can lead small teams and ship production features independently. Would you like specific job recommendations?",
}

export function CareerCoach() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi Tatenda! I'm your AI career coach. I can help with career planning, interview prep, skill gaps, and salary guidance for the Zimbabwean job market. What would you like to work on?",
    },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)

  function send(text?: string) {
    const content = (text ?? input).trim()
    if (!content || loading) return

    setMessages((prev) => [...prev, { role: "user", content }])
    setInput("")
    setLoading(true)

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: mockReplies[content] ?? mockReplies.default,
        },
      ])
      setLoading(false)
    }, 1200)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {starters.map((s) => (
          <Button
            key={s}
            variant="outline"
            size="sm"
            className="h-auto whitespace-normal text-left"
            onClick={() => send(s)}
          >
            {s}
          </Button>
        ))}
      </div>

      <Card className="flex min-h-[500px] flex-col gap-0 p-0">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <Sparkles className="size-5 text-primary" />
          <span className="font-medium">AI Career Coach</span>
        </div>

        <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={cn(
                "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                msg.role === "user"
                  ? "ml-auto bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground",
              )}
            >
              {msg.content}
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" />
              Thinking...
            </div>
          )}
        </div>

        <div className="flex gap-2 border-t border-border p-4">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                send()
              }
            }}
            placeholder="Ask about careers, interviews, skills..."
            rows={2}
            className="min-h-0 resize-none"
          />
          <Button onClick={() => send()} disabled={!input.trim() || loading}>
            <Send className="size-4" />
          </Button>
        </div>
      </Card>
    </div>
  )
}
