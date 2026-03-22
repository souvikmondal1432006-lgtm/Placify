"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { OverviewChart } from "@/components/overview-chart"
import { Briefcase, Users, FileText, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState, useEffect } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { motion } from "framer-motion"

export default function RecruiterDashboardPage() {
    const [user, setUser] = useState<any>(null)
    const [stats, setStats] = useState<any>(null)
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
            
        fetch("/api/recruiter/analytics")
            .then(res => res.json())
            .then(data => setStats(data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false))

    }, [])

    return (
        <div className="flex-1 space-y-4">
            <div className="flex items-center justify-between">
                <div>
                     {loading ? (
                        <div className="space-y-2">
                            <Skeleton className="h-9 w-64 bg-muted/60" />
                            <Skeleton className="h-4 w-96 bg-muted/60" />
                        </div>
                    ) : (
                        <>
                            <h2 className="text-3xl font-bold tracking-tight">
                                Welcome back, {user?.name || "HR Manager"}!
                            </h2>
                            <p className="text-muted-foreground pt-1">Manage your job posts and applicants for {user?.company || "your company"}.</p>
                        </>
                    )}
                </div>

                <div className="flex items-center gap-6">
                    {!loading && user && (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.8 }} 
                            animate={{ opacity: 1, scale: 1 }}
                            className="hidden sm:flex items-center gap-3 border-r pr-6 border-muted-foreground/20"
                        >
                            <div className="text-right">
                                <p className="text-sm font-medium">{user.email}</p>
                                <p className="text-xs text-muted-foreground capitalize">{user.company} • {user.role}</p>
                            </div>
                            <Avatar className="h-10 w-10 border-2 border-primary/20">
                                <AvatarImage src={user.image} alt={user.name} />
                                <AvatarFallback>{user.name?.charAt(0)}</AvatarFallback>
                            </Avatar>
                        </motion.div>
                    )}
                    <Button asChild>
                        <Link href="/dashboard/recruiter/post-job">
                            <Plus className="mr-2 h-4 w-4" /> Post New Job
                        </Link>
                    </Button>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
                        <Briefcase className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        {loading ? <Skeleton className="h-8 w-16" /> : (
                            <div className="text-2xl font-bold">{stats?.activeJobs || 0}</div>
                        )}
                        <p className="text-xs text-muted-foreground mt-1">Total operational posts</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Applicants</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        {loading ? <Skeleton className="h-8 w-16" /> : (
                            <div className="text-2xl font-bold">{stats?.totalApplicants || 0}</div>
                        )}
                        <p className="text-xs text-muted-foreground mt-1">Across all jobs</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Shortlisted</CardTitle>
                        <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        {loading ? <Skeleton className="h-8 w-16" /> : (
                            <div className="text-2xl font-bold">{stats?.shortlisted || 0}</div>
                        )}
                        <p className="text-xs text-muted-foreground mt-1">Ready for interview</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Applicant Trends</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <OverviewChart />
                    </CardContent>
                </Card>
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Recent Applicants</CardTitle>
                        <CardDescription>Review recent applications.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {loading ? (
                                <div className="space-y-4">
                                    <Skeleton className="h-12 w-full" />
                                    <Skeleton className="h-12 w-full" />
                                    <Skeleton className="h-12 w-full" />
                                </div>
                            ) : stats?.recentApplicants?.length > 0 ? (
                                stats.recentApplicants.map((app: any) => (
                                    <div key={app.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                                        <div>
                                            <p className="font-medium">{app.student.name}</p>
                                            <p className="text-sm text-muted-foreground">{app.job.title} • {app.status}</p>
                                        </div>
                                        <Button asChild size="sm" variant="outline">
                                            <Link href="/dashboard/recruiter/applicants">Review</Link>
                                        </Button>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center text-muted-foreground py-6 text-sm">
                                    No applications recieved yet.
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
