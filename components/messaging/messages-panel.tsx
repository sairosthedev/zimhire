"use client"

import { useState } from "react"
import { Send } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { conversations, type Message } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

export function MessagesPanel({ variant = "seeker" }: { variant?: "seeker" | "employer" }) {
  const [selected, setSelected] = useState<Message>(conversations[0])
  const [draft, setDraft] = useState("")
  const [sent, setSent] = useState<string[]>([])

  function send() {
    const text = draft.trim()
    if (!text) return
    setSent((prev) => [...prev, text])
    setDraft("")
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[300px_1fr] lg:gap-0 lg:overflow-hidden lg:rounded-2xl lg:border lg:border-border">
      <div className="flex flex-col gap-2 lg:border-r lg:border-border lg:bg-card lg:p-3">
        <h2 className="px-2 text-sm font-semibold text-foreground lg:px-1">
          {variant === "employer" ? "Candidate messages" : "Messages"}
        </h2>
        {conversations.map((conv) => (
          <button
            key={conv.id}
            type="button"
            onClick={() => setSelected(conv)}
            className={cn(
              "flex items-start gap-3 rounded-xl p-3 text-left transition-colors",
              selected.id === conv.id
                ? "bg-primary/10"
                : "hover:bg-secondary",
            )}
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold">
              {conv.initials}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-sm font-medium">{conv.name}</p>
                <span className="shrink-0 text-xs text-muted-foreground">{conv.time}</span>
              </div>
              <p className="mt-0.5 truncate text-xs text-muted-foreground">{conv.preview}</p>
            </div>
            {conv.unread > 0 && (
              <Badge className="shrink-0">{conv.unread}</Badge>
            )}
          </button>
        ))}
      </div>

      <Card className="flex min-h-[480px] flex-col gap-0 rounded-2xl p-0 lg:rounded-none lg:border-0 lg:shadow-none">
        <div className="flex items-center gap-3 border-b border-border p-4">
          <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-sm font-semibold">
            {selected.initials}
          </span>
          <div>
            <p className="font-medium">{selected.name}</p>
            <p className="text-xs text-muted-foreground">{selected.role}</p>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
          {selected.messages.map((msg, i) => (
            <div
              key={i}
              className={cn(
                "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm",
                msg.from === "me"
                  ? "ml-auto bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground",
              )}
            >
              <p>{msg.text}</p>
              <p
                className={cn(
                  "mt-1 text-xs",
                  msg.from === "me" ? "text-primary-foreground/70" : "text-muted-foreground",
                )}
              >
                {msg.time}
              </p>
            </div>
          ))}
          {sent.map((text, i) => (
            <div key={`sent-${i}`} className="ml-auto max-w-[80%] rounded-2xl bg-primary px-4 py-2.5 text-sm text-primary-foreground">
              <p>{text}</p>
              <p className="mt-1 text-xs text-primary-foreground/70">Just now</p>
            </div>
          ))}
        </div>

        <div className="flex gap-2 border-t border-border p-4">
          <Input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Type a message..."
          />
          <Button onClick={send} disabled={!draft.trim()}>
            <Send className="size-4" />
          </Button>
        </div>
      </Card>
    </div>
  )
}
