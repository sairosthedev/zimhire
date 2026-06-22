"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react"

export function ContactForm() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card className="gap-0 p-6">
        <h2 className="text-lg font-semibold">Send a message</h2>
        {sent ? (
          <div className="mt-6 flex flex-col items-center gap-3 py-8 text-center">
            <CheckCircle2 className="size-12 text-primary" />
            <p className="font-medium">Message sent!</p>
            <p className="text-sm text-muted-foreground">
              We&apos;ll get back to you within 1–2 business days.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" required />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" required />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" rows={5} required />
            </div>
            <Button type="submit">Send message</Button>
          </form>
        )}
      </Card>

      <div className="flex flex-col gap-6">
        {[
          { icon: Mail, label: "Email", value: "hello@zimhire.co.zw" },
          { icon: Phone, label: "Phone", value: "+263 242 000 000" },
          { icon: MapPin, label: "Office", value: "Harare, Zimbabwe" },
        ].map((item) => (
          <Card key={item.label} className="flex-row items-center gap-4 p-5">
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <item.icon className="size-5" />
            </span>
            <div>
              <p className="text-sm text-muted-foreground">{item.label}</p>
              <p className="font-medium">{item.value}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
