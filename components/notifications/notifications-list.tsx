"use client"

import { useState } from "react"
import {
  Bell,
  Briefcase,
  MessageSquare,
  Sparkles,
  CheckCheck,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { notifications, type Notification } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const typeIcons = {
  application: Briefcase,
  message: MessageSquare,
  job: Sparkles,
  system: Bell,
}

export function NotificationsList() {
  const [items, setItems] = useState(notifications)
  const unread = items.filter((n) => !n.read).length

  function markAllRead() {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  function toggleRead(id: string) {
    setItems((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n)),
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Notifications</h1>
          <p className="mt-1 text-muted-foreground">
            {unread > 0 ? `${unread} unread` : "You're all caught up"}
          </p>
        </div>
        {unread > 0 && (
          <Button variant="outline" size="sm" onClick={markAllRead}>
            <CheckCheck className="size-4" />
            Mark all read
          </Button>
        )}
      </div>

      <Card className="mt-6 gap-0 divide-y divide-border p-0">
        {items.map((n) => (
          <NotificationRow key={n.id} item={n} onToggle={() => toggleRead(n.id)} />
        ))}
      </Card>
    </div>
  )
}

function NotificationRow({
  item,
  onToggle,
}: {
  item: Notification
  onToggle: () => void
}) {
  const Icon = typeIcons[item.type]

  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        "flex w-full items-start gap-4 p-5 text-left transition-colors hover:bg-secondary/50",
        !item.read && "bg-primary/5",
      )}
    >
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-xl",
          item.read ? "bg-secondary text-muted-foreground" : "bg-primary/10 text-primary",
        )}
      >
        <Icon className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="font-medium text-foreground">{item.title}</p>
          {!item.read && (
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              New
            </Badge>
          )}
        </div>
        <p className="mt-0.5 text-sm text-muted-foreground">{item.body}</p>
        <p className="mt-1 text-xs text-muted-foreground">{item.time}</p>
      </div>
    </button>
  )
}
