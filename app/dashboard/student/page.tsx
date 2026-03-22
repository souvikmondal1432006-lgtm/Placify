"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Briefcase, Building2, CheckCircle, Clock, TrendingUp } from "lucide-react"
import { AnimatedCounter } from "@/components/animated-counter"
import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const defaultStats = [
    { title: "Profile Score", value: 0, icon: CheckCircle, color: "text-emerald-500", gradient: "from-emerald-500 to-teal-500" },
    { title: "CGPA", value: 0, icon: TrendingUp, color: "text-primary", gradient: "from-blue-500 to-cyan-500" },
    { title: "Applied Jobs", value: 0, icon: Briefcase, color: "text-violet-500", gradient: "from-violet-500 to-purple-500" },
    { title: "Upcoming Drives", value: 3, icon: Clock, color: "text-orange-500", gradient: "from-orange-500 to-pink-500" },
]

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
}

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
}

export default function StudentDashboardPage() {
    const [user, setUser] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const [studentProfile, setStudentProfile] = useState<any>(null)
    const [calculatedStats, setCalculatedStats] = useState(defaultStats)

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

        // Also fetch the full profile to calculate accurate stats
        fetch("/api/profile")
            .then(res => res.json())
            .then(data => {
                if (!data.error) {
                    setStudentProfile(data)
                    
                    // Smart Calculations
                    let filledCount = 0
                    const exactFields = ['name', 'phone', 'address', 'linkedinUrl', 'githubUrl', 'collegeName', 'branch', 'cgpa', 'skills', 'resumeUrl']
                    exactFields.forEach(f => {
                        if (data[f] && data[f].toString().trim() !== "") filledCount++
                    })
                    const score = Math.round((filledCount / exactFields.length) * 100)
                    
                    setCalculatedStats([
                        { title: "Profile Score", value: score, icon: CheckCircle, color: "text-emerald-500", gradient: "from-emerald-500 to-teal-500" },
                        { title: "CGPA", value: data.cgpa || 0, icon: TrendingUp, color: "text-primary", gradient: "from-blue-500 to-cyan-500" },
                        { title: "Applied Jobs", value: data.applications?.length || 0, icon: Briefcase, color: "text-violet-500", gradient: "from-violet-500 to-purple-500" },
                        { title: "Upcoming Drives", value: 3, icon: Clock, color: "text-orange-500", gradient: "from-orange-500 to-pink-500" },
                    ])
                }
            })
            .finally(() => setLoading(false))
    }, [])

    return (
        <div className="space-y-6">
            <motion.div
                className="space-y-1 flex items-center justify-between"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <div>
                    {loading ? (
                        <div className="space-y-2">
                            <Skeleton className="h-9 w-64 bg-muted/60" />
                            <Skeleton className="h-4 w-96 bg-muted/60" />
                        </div>
                    ) : (
                        <>
                            <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text flex items-center gap-3">
                                Welcome back, {user?.name || "Student"}!
                            </h2>
                            <p className="text-muted-foreground">Track your progress and explore new opportunities</p>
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
                            <div className="flex items-center justify-end gap-2 mt-1">
                                {studentProfile?.branch && (
                                    <Badge variant="outline" className="text-xs bg-white/5 border-white/10">{studentProfile.branch}</Badge>
                                )}
                                <Badge className="text-xs capitalize bg-primary/20 text-primary hover:bg-primary/30">{user.role}</Badge>
                            </div>
                        </div>
                        <Avatar className="h-12 w-12 border-2 border-primary/20">
                            <AvatarImage src={user.image} alt={user.name} />
                            <AvatarFallback>{user.name?.charAt(0)}</AvatarFallback>
                        </Avatar>
                    </motion.div>
                )}
            </motion.div>

            <motion.div
                className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
                variants={container}
                initial="hidden"
                animate="show"
            >
                {calculatedStats.map((stat) => (
                    <motion.div key={stat.title} variants={item}>
                        <Card className="relative overflow-hidden border-0 shadow-md hover:shadow-lg transition-all group h-full">
                            <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-5 group-hover:opacity-10 transition-opacity`} />
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                                <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.gradient} bg-opacity-10`}>
                                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">
                                    {stat.title === "Profile Score" ? (
                                        <>
                                            <AnimatedCounter value={stat.value} />%
                                        </>
                                    ) : (
                                        <AnimatedCounter value={stat.value} />
                                    )}
                                </div>
                                {stat.title === "Profile Score" && (
                                    <Progress value={stat.value} className="mt-2 h-2" />
                                )}
                                <p className="text-xs text-muted-foreground mt-2">
                                    {stat.title === "Profile Score" && "Complete your skills section"}
                                    {stat.title === "CGPA" && "Top 5% in your branch"}
                                    {stat.title === "Applied Jobs" && "2 interviews scheduled"}
                                    {stat.title === "Upcoming Drives" && "Next: Microsoft on Nov 20"}
                                </p>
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
                    <Card className="border-0 shadow-md bg-gradient-to-br from-background to-muted/20 backdrop-blur h-full">
                        <CardHeader>
                            <CardTitle>Recommended Jobs</CardTitle>
                            <CardDescription>
                                Jobs that match your profile and preferences.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {[1, 2, 3].map((i) => (
                                    <motion.div
                                        key={i}
                                        className="flex items-center justify-between rounded-lg border p-4 bg-background hover:bg-muted/50 hover:shadow-md transition-all group"
                                        whileHover={{ scale: 1.02 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/60 bg-opacity-10 group-hover:scale-110 transition-transform">
                                                <Building2 className="h-5 w-5 text-primary" />
                                            </div>
                                            <div>
                                                <p className="font-medium leading-none">Senior Frontend Developer</p>
                                                <p className="text-sm text-muted-foreground mt-1">Google • Bangalore</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20">
                                                24 LPA
                                            </Badge>
                                            <Button size="sm" className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70">
                                                Apply
                                            </Button>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                <motion.div
                    className="lg:col-span-3"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    <Card className="border-0 shadow-md bg-gradient-to-br from-background to-muted/20 backdrop-blur h-full">
                        <CardHeader>
                            <CardTitle>Application Status</CardTitle>
                            <CardDescription>
                                Track your recent applications.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                <motion.div
                                    className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                                    whileHover={{ x: 4 }}
                                >
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium leading-none">Amazon</p>
                                        <p className="text-xs text-muted-foreground">SDE Intern</p>
                                    </div>
                                    <Badge className="bg-emerald-500 text-white hover:bg-emerald-600">Selected</Badge>
                                </motion.div>
                                <motion.div
                                    className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                                    whileHover={{ x: 4 }}
                                >
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium leading-none">Microsoft</p>
                                        <p className="text-xs text-muted-foreground">Software Engineer</p>
                                    </div>
                                    <Badge variant="outline" className="border-sky-500 text-sky-500">Interview</Badge>
                                </motion.div>
                                <motion.div
                                    className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                                    whileHover={{ x: 4 }}
                                >
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium leading-none">Flipkart</p>
                                        <p className="text-xs text-muted-foreground">Product Analyst</p>
                                    </div>
                                    <Badge variant="secondary">Applied</Badge>
                                </motion.div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    )
}
