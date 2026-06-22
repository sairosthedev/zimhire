"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  Bookmark,
  Bell,
  Menu,
  User,
  Upload,
  MessageSquare,
  Brain,
  Building2,
  Users,
  GraduationCap,
  type LucideIcon,
} from "lucide-react"
import { Brand } from "@/components/brand"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

type NavItem = { label: string; href: string; icon: LucideIcon }

const seekerNav: NavItem[] = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "My Profile", href: "/dashboard/profile", icon: User },
  { label: "AI CV Builder", href: "/dashboard/cv-builder", icon: FileText },
  { label: "Resume & Score", href: "/dashboard/resume", icon: Upload },
  { label: "Applications", href: "/dashboard/applications", icon: Briefcase },
  { label: "Saved Jobs", href: "/dashboard/saved", icon: Bookmark },
  { label: "Career Coach", href: "/dashboard/coach", icon: Brain },
  { label: "My Courses", href: "/dashboard/courses", icon: GraduationCap },
  { label: "Messages", href: "/dashboard/messages", icon: MessageSquare },
]

const employerNav: NavItem[] = [
  { label: "Overview", href: "/employer", icon: LayoutDashboard },
  { label: "Company Profile", href: "/employer/company", icon: Building2 },
  { label: "My Jobs", href: "/employer/jobs", icon: Briefcase },
  { label: "Post a Job", href: "/employer/post-job", icon: FileText },
  { label: "Applicants", href: "/employer/applicants", icon: Users },
  { label: "Messages", href: "/employer/messages", icon: MessageSquare },
]

function NavLinks({
  items,
  pathname,
  onNavigate,
}: {
  items: NavItem[]
  pathname: string
  onNavigate?: () => void
}) {
  return (
    <nav className="flex flex-col gap-1">
      {items.map((item) => {
        const active =
          pathname === item.href ||
          (item.href !== "/dashboard" &&
            item.href !== "/employer" &&
            pathname.startsWith(item.href))
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground",
            )}
          >
            <item.icon className="size-4.5" />
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}

export function DashboardShell({
  children,
  variant = "seeker",
  user = { name: "Tatenda Moyo", role: "Job Seeker", initials: "TM" },
}: {
  children: ReactNode
  variant?: "seeker" | "employer"
  user?: { name: string; role: string; initials: string }
}) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const items = variant === "employer" ? employerNav : seekerNav

  return (
    <div className="flex min-h-screen bg-secondary/30">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-sidebar lg:flex">
        <div className="flex h-16 items-center border-b border-border px-6">
          <Brand />
        </div>
        <div className="flex-1 px-3 py-4">
          <NavLinks items={items} pathname={pathname} />
        </div>
        <div className="border-t border-border p-3">
          <div className="flex items-center gap-3 rounded-lg px-2 py-2">
            <Avatar className="size-9">
              <AvatarFallback>{user.initials}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">
                {user.name}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {user.role}
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-background/80 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 p-0">
                <SheetHeader className="border-b border-border px-6">
                  <SheetTitle>
                    <Brand />
                  </SheetTitle>
                </SheetHeader>
                <div className="px-3 py-4">
                  <NavLinks
                    items={items}
                    pathname={pathname}
                    onNavigate={() => setOpen(false)}
                  />
                </div>
              </SheetContent>
            </Sheet>
            <Link href="/" className="lg:hidden">
              <Brand />
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" aria-label="Notifications" asChild>
              <Link href={variant === "employer" ? "/employer/notifications" : "/dashboard/notifications"}>
                <Bell className="size-5" />
              </Link>
            </Button>
            <Avatar className="size-9 lg:hidden">
              <AvatarFallback>{user.initials}</AvatarFallback>
            </Avatar>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  )
}
