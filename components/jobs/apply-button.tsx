"use client"

import { useState } from "react"
import { Check, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ApplyButton({ className }: { className?: string }) {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle")

  function apply() {
    if (state !== "idle") return
    setState("loading")
    setTimeout(() => setState("done"), 900)
  }

  return (
    <Button
      onClick={apply}
      disabled={state !== "idle"}
      size="lg"
      className={className}
    >
      {state === "loading" && <Loader2 className="size-4 animate-spin" />}
      {state === "done" && <Check className="size-4" />}
      {state === "idle" && "Apply now"}
      {state === "loading" && "Submitting..."}
      {state === "done" && "Application sent"}
    </Button>
  )
}
