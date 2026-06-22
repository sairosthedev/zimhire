"use client"

import { useState } from "react"
import { Bookmark, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function SaveJobButton({ className }: { className?: string }) {
  const [saved, setSaved] = useState(false)

  return (
    <Button
      variant="outline"
      className={cn(className, saved && "border-primary text-primary")}
      onClick={() => setSaved((v) => !v)}
    >
      {saved ? <Check className="size-4" /> : <Bookmark className="size-4" />}
      {saved ? "Saved" : "Save job"}
    </Button>
  )
}
