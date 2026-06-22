"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Loader2, Briefcase, Building2 } from "lucide-react"
import { AuthShell } from "@/components/auth/auth-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type Role = "seeker" | "employer"

export default function RegisterPage() {
  const router = useRouter()
  const [role, setRole] = useState<Role>("seeker")
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setTimeout(
      () => router.push(role === "employer" ? "/employer" : "/dashboard"),
      700,
    )
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join ZimHire and get matched to the right opportunities."
    >
      <div className="grid grid-cols-2 gap-3">
        {(
          [
            { value: "seeker", label: "Job Seeker", icon: Briefcase },
            { value: "employer", label: "Employer", icon: Building2 },
          ] as const
        ).map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => setRole(opt.value)}
            aria-pressed={role === opt.value}
            className={cn(
              "flex flex-col items-center gap-2 rounded-xl border p-4 text-sm font-medium transition-colors",
              role === opt.value
                ? "border-primary bg-primary/5 text-foreground"
                : "border-border text-muted-foreground hover:bg-secondary",
            )}
          >
            <opt.icon
              className={cn(
                "size-5",
                role === opt.value ? "text-primary" : "text-muted-foreground",
              )}
            />
            {opt.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">
            {role === "employer" ? "Company name" : "Full name"}
          </Label>
          <Input
            id="name"
            placeholder={role === "employer" ? "Acme Pvt Ltd" : "Tatenda Moyo"}
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@example.com" required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="phone">Phone number</Label>
          <Input id="phone" type="tel" placeholder="+263 77 123 4567" required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="At least 8 characters"
            required
          />
        </div>
        <Button type="submit" className="mt-2 w-full" disabled={loading}>
          {loading && <Loader2 className="size-4 animate-spin" />}
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </AuthShell>
  )
}
