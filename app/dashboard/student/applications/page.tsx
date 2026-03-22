"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Calendar, Building2, Briefcase, ClipboardList, Loader2, Search, Filter } from "lucide-react"
import { motion } from "framer-motion"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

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

export default function ApplicationsPage() {
    const [applications, setApplications] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState("")
    const [statusFilter, setStatusFilter] = useState("All")

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const res = await fetch("/api/applications/user")
                if (res.ok) {
                    setApplications(await res.json())
                }
            } catch (error) {
                console.error("Failed to load applications", error)
            } finally {
                setLoading(false)
            }
        }
        fetchApplications()
    }, [])

    if (loading) {
        return (
            <div className="flex h-[80vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }

    const filteredApps = applications.filter((app) => {
        const matchesSearch = app.job?.company?.name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              app.job?.title?.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesStatus = statusFilter === "All" || app.status === statusFilter
        return matchesSearch && matchesStatus
    })

    return (
        <div className="space-y-6">
            <motion.div
                className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <div className="space-y-1">
                    <h2 className="text-3xl font-bold tracking-tight">Application Status</h2>
                    <p className="text-muted-foreground">Track your job applications and interview progress</p>
                </div>
                
                {applications.length > 0 && (
                    <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                        <div className="relative w-full sm:w-[250px]">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search companies..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-9 bg-background focus:border-primary transition-colors"
                            />
                        </div>
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-full sm:w-[150px] bg-background">
                                <Filter className="h-4 w-4 mr-2 text-muted-foreground" />
                                <SelectValue placeholder="Filter Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="All">All Statuses</SelectItem>
                                <SelectItem value="Pending">Pending</SelectItem>
                                <SelectItem value="Shortlisted">Shortlisted</SelectItem>
                                <SelectItem value="Selected">Selected</SelectItem>
                                <SelectItem value="Rejected">Rejected</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                )}
            </motion.div>

            {applications.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center justify-center py-24 text-muted-foreground gap-4 bg-muted/20 border-border border border-dashed rounded-xl"
                >
                    <ClipboardList className="h-14 w-14 opacity-20" />
                    <div className="text-center">
                        <p className="text-lg font-medium">No applications yet</p>
                        <p className="text-sm mt-1">Go to the <span className="text-primary font-medium">Jobs</span> page and click <span className="text-primary font-medium">Apply Now</span> to get started.</p>
                    </div>
                </motion.div>
            ) : filteredApps.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-20 text-muted-foreground gap-3 bg-muted/10 border-border border rounded-xl"
                >
                    <Search className="h-10 w-10 opacity-20" />
                    <p className="text-lg font-medium">No results found</p>
                    <p className="text-sm">Try adjusting your filters or search query.</p>
                </motion.div>
            ) : (
                <motion.div
                    className="grid gap-4"
                    variants={container}
                    initial="hidden"
                    animate="show"
                >
                    {filteredApps.map((app) => (
                        <motion.div key={app.id} variants={item}>
                            <Card className="border border-white/10 bg-black/40 backdrop-blur-xl shadow-sm hover:shadow-md hover:border-primary/30 transition-all overflow-hidden relative">
                                <CardHeader className="relative z-10">
                                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                        <div className="flex items-start gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                                                <Building2 className="h-5 w-5 text-primary" />
                                            </div>
                                            <div>
                                                <CardTitle className="text-lg">{app.job?.company?.name || "Unknown Company"}</CardTitle>
                                                <CardDescription className="flex items-center gap-1 mt-1 font-medium text-foreground/80">
                                                    <Briefcase className="h-3 w-3" />
                                                    {app.job?.title || "Unknown Role"}
                                                </CardDescription>
                                            </div>
                                        </div>
                                        {app.status === "Selected" ? (
                                            <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white w-fit">Selected</Badge>
                                        ) : app.status === "Rejected" ? (
                                            <Badge variant="destructive" className="w-fit">Rejected</Badge>
                                        ) : app.status === "Shortlisted" ? (
                                            <Badge className="bg-blue-500 hover:bg-blue-600 text-white w-fit">Shortlisted</Badge>
                                        ) : (
                                            <Badge className="bg-muted text-muted-foreground hover:bg-muted/80 w-fit">{app.status}</Badge>
                                        )}
                                    </div>
                                </CardHeader>
                                <CardContent className="relative z-10">
                                    <div className="grid gap-4 sm:grid-cols-3 bg-white/5 border border-white/5 p-4 rounded-lg">
                                        <div className="space-y-1">
                                            <p className="text-xs text-muted-foreground flex items-center gap-1 uppercase tracking-wider font-semibold">
                                                <Calendar className="h-3 w-3" />
                                                Applied Date
                                            </p>
                                            <p className="text-sm font-medium">
                                                {new Date(app.appliedAt).toLocaleDateString("en-US", {
                                                    year: "numeric",
                                                    month: "long",
                                                    day: "numeric",
                                                })}
                                            </p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Package</p>
                                            <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                                                {app.job?.salary || "N/A"}
                                            </p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Cover Letter</p>
                                            <p className="text-sm font-medium truncate max-w-[200px]" title={app.coverLetter}>
                                                {app.coverLetter || "None provided"}
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            )}
        </div>
    )
}
