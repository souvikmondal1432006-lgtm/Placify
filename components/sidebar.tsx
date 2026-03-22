"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
    LayoutDashboard,
    Users,
    Building2,
    Briefcase,
    BarChart3,
    LogOut,
    GraduationCap,
    ClipboardList
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { motion } from "framer-motion"

const sidebarItems = {
    admin: [
        { name: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
        { name: "Students", href: "/dashboard/admin/students", icon: GraduationCap },
        { name: "Companies", href: "/dashboard/admin/companies", icon: Building2 },
        { name: "Jobs", href: "/dashboard/admin/jobs", icon: Briefcase },
        { name: "Applications", href: "/dashboard/admin/applications", icon: ClipboardList },
        { name: "Analytics", href: "/dashboard/admin/analytics", icon: BarChart3 },
    ],
    student: [
        { name: "Dashboard", href: "/dashboard/student", icon: LayoutDashboard },
        { name: "Profile", href: "/dashboard/student/profile", icon: Users },
        { name: "Jobs", href: "/dashboard/student/jobs", icon: Briefcase },
        { name: "Applications", href: "/dashboard/student/applications", icon: BarChart3 },
    ],
    recruiter: [
        { name: "Dashboard", href: "/dashboard/recruiter", icon: LayoutDashboard },
        { name: "Post Job", href: "/dashboard/recruiter/post-job", icon: Briefcase },
        { name: "Applicants", href: "/dashboard/recruiter/applicants", icon: Users },
    ]
}

export function Sidebar() {
    const pathname = usePathname()

    const role = pathname?.includes("/admin") ? "admin"
        : pathname?.includes("/student") ? "student"
            : pathname?.includes("/recruiter") ? "recruiter"
                : "student"

    const items = sidebarItems[role as keyof typeof sidebarItems] || sidebarItems.student

    return (
        <aside className="hidden border-r bg-muted/40 md:block fixed left-0 top-0 h-screen w-60 lg:w-64 z-40">
            <div className="flex h-full flex-col">
                <div className="flex h-16 items-center justify-between border-b px-4 lg:px-6 shrink-0">
                    <Link href="/" className="flex items-center gap-2 font-semibold">
                        <GraduationCap className="h-5 w-5 text-primary" />
                        <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                            Placify
                        </span>
                    </Link>
                    <ThemeToggle />
                </div>
                <div className="flex-1 overflow-auto py-4">
                    <nav className="grid items-start px-3 lg:px-4 gap-1">
                        {items.map((item, index) => (
                            <motion.div
                                key={item.href}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Link
                                    href={item.href}
                                    className={cn(
                                        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all hover:text-primary relative group",
                                        pathname === item.href
                                            ? "bg-muted text-primary font-medium"
                                            : "text-muted-foreground"
                                    )}
                                >
                                    {pathname === item.href && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="absolute inset-0 bg-muted rounded-lg"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}
                                    <item.icon className="h-4 w-4 relative z-10" />
                                    <span className="relative z-10">{item.name}</span>
                                </Link>
                            </motion.div>
                        ))}
                    </nav>
                </div>
                <div className="mt-auto p-4 border-t shrink-0">
                    <Button variant="outline" className="w-full justify-start gap-2 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50 transition-colors" asChild>
                        <Link href="/login">
                            <LogOut className="h-4 w-4" />
                            Logout
                        </Link>
                    </Button>
                </div>
            </div>
        </aside>
    )
}
