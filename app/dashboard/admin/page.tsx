"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { OverviewChart } from "@/components/overview-chart"
import { RecentActivity } from "@/components/recent-activity"
import { Building2, GraduationCap, Briefcase, Users, TrendingUp, TrendingDown } from "lucide-react"
import { AnimatedCounter } from "@/components/animated-counter"
import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
}

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
}

export default function AdminDashboardPage() {
    const [user, setUser] = useState<any>(null)
    const [statsData, setStatsData] = useState<any>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const storedUser = localStorage.getItem("user")
        if (storedUser) {
            setUser(JSON.parse(storedUser))
            setLoading(false)
        }

        fetch("/api/user/me")
            .then(res => res.json())
            .then(data => {
                if (!data.error) {
                    setUser(data)
                    localStorage.setItem("user", JSON.stringify(data))
                } else {
                    window.location.href = "/login"
                }
            })
            .catch(err => console.error(err))

        fetch("/api/admin/analytics")
            .then(res => res.json())
            .then(data => setStatsData(data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false))

    }, [])

    const liveStats = [
        {
            title: "Total Students",
            value: statsData?.totalStudents || 0,
            change: "Registered",
            trend: "up",
            icon: GraduationCap,
            description: "in system",
            gradient: "from-blue-500 to-cyan-500"
        },
        {
            title: "Placed Percentage",
            value: statsData?.placedPercentage || 0,
            change: `${statsData?.placedStudents || 0} Placed`,
            trend: "up",
            icon: Users,
            description: "placement record",
            gradient: "from-emerald-500 to-teal-500",
            isPercent: true
        },
        {
            title: "Active Companies",
            value: statsData?.activeCompanies || 0,
            change: "Live",
            trend: "up",
            icon: Building2,
            description: "hosting drives",
            gradient: "from-violet-500 to-purple-500"
        },
        {
            title: "Open Jobs",
            value: statsData?.openJobs || 0,
            change: "Active",
            trend: "neutral",
            icon: Briefcase,
            description: "across domains",
            gradient: "from-orange-500 to-pink-500"
        },
    ]

    return (
        <div className="space-y-6">
            <div className="space-y-1 flex items-center justify-between">
                <div>
                    {loading ? (
                        <div className="space-y-2">
                            <Skeleton className="h-9 w-64 bg-muted/60" />
                            <Skeleton className="h-4 w-96 bg-muted/60" />
                        </div>
                    ) : (
                        <>
                            <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                                Welcome back, {user?.name || "Admin"}!
                            </h2>
                            <p className="text-muted-foreground">Here's what's happening across the platform today.</p>
                        </>
                    )}
                </div>
                {!loading && user && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }} 
                        animate={{ opacity: 1, scale: 1 }}
                        className="hidden sm:flex items-center gap-3"
                    >
                        <div className="text-right">
                            <p className="text-sm font-medium">{user.email}</p>
                            <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
                        </div>
                        <Avatar className="h-12 w-12 border-2 border-primary/20">
                            <AvatarImage src={user.image} alt={user.name} />
                            <AvatarFallback>{user.name?.charAt(0)}</AvatarFallback>
                        </Avatar>
                    </motion.div>
                )}
            </div>

            <motion.div
                className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
                variants={container}
                initial="hidden"
                animate="show"
            >
                {liveStats.map((stat) => (
                    <motion.div key={stat.title} variants={item}>
                        <Card className="relative overflow-hidden border-0 shadow-md hover:shadow-lg transition-shadow h-full">
                            <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-5`} />
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">
                                    {stat.title}
                                </CardTitle>
                                <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.gradient} bg-opacity-10`}>
                                    <stat.icon className="h-4 w-4 text-foreground" />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold flex items-center">
                                    {loading ? <Skeleton className="h-8 w-16" /> : (
                                        <>
                                            <AnimatedCounter value={stat.value} />
                                            {stat.isPercent && "%"}
                                        </>
                                    )}
                                </div>
                                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                                    {stat.trend === "up" && <TrendingUp className="h-3 w-3 text-emerald-500" />}
                                    {stat.trend === "down" && <TrendingDown className="h-3 w-3 text-red-500" />}
                                    <span className={stat.trend === "up" ? "text-emerald-500" : ""}>
                                        {stat.change}
                                    </span>
                                    <span>{stat.description}</span>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </motion.div>

            <div className="grid gap-6 lg:grid-cols-7">
                <motion.div
                    className="lg:col-span-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <Card className="shadow-md border-0 bg-gradient-to-br from-background to-muted/20 backdrop-blur h-full">
                        <CardHeader>
                            <CardTitle>Placement Overview</CardTitle>
                            <CardDescription>
                                Department-wise placement statistics for the current batch.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="pt-4">
                            <OverviewChart />
                        </CardContent>
                    </Card>
                </motion.div>

                <motion.div
                    className="lg:col-span-3"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    <Card className="shadow-md border-0 bg-gradient-to-br from-background to-muted/20 backdrop-blur h-full">
                        <CardHeader>
                            <CardTitle>Recent Activity</CardTitle>
                            <CardDescription>
                                Latest placement updates.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <RecentActivity />
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    )
}
