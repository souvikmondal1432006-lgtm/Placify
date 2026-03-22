"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Loader2, Search, Filter, Eye, FileText, Calendar } from "lucide-react"
import { Input } from "@/components/ui/input"
import { motion } from "framer-motion"

export default function AdminApplicationsPage() {
    const [applications, setApplications] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState("")

    useEffect(() => {
        const fetchApps = async () => {
            try {
                const res = await fetch("/api/admin/applications")
                if (res.ok) {
                    setApplications(await res.json())
                }
            } catch (error) {
                console.error("Failed to load applications:", error)
            } finally {
                setLoading(false)
            }
        }
        fetchApps()
    }, [])

    const handleStatusChange = async (id: string, newStatus: string) => {
        // Optimistic UI update
        const previousApps = [...applications]
        setApplications(apps => apps.map(app => app.id === id ? { ...app, status: newStatus } : app))

        try {
            const res = await fetch("/api/admin/applications", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id, status: newStatus })
            })

            if (!res.ok) {
                // Revert if failed
                setApplications(previousApps)
                alert("Failed to update status")
            }
        } catch (error) {
            console.error("Status update error", error)
            setApplications(previousApps)
        }
    }

    const filteredApps = applications.filter((app) => {
        const query = searchQuery.toLowerCase()
        return (
            app.student?.name?.toLowerCase().includes(query) ||
            app.job?.company?.name?.toLowerCase().includes(query) ||
            app.job?.title?.toLowerCase().includes(query)
        )
    })

    if (loading) {
        return (
            <div className="flex h-[80vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <motion.div
                className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Applications Management</h2>
                    <p className="text-muted-foreground">View and update all student applications system-wide.</p>
                </div>
                <div className="relative w-full sm:w-[300px]">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search student or company..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9 bg-background focus:border-primary"
                    />
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid gap-4"
            >
                {filteredApps.length === 0 ? (
                    <div className="text-center py-20 bg-muted/20 border border-dashed rounded-xl text-muted-foreground">
                        <Search className="h-10 w-10 mx-auto opacity-20 mb-3" />
                        <p className="text-lg font-medium">No applications found</p>
                        <p className="text-sm">No applications match your search query.</p>
                    </div>
                ) : (
                    filteredApps.map((app) => (
                        <Card key={app.id} className="overflow-hidden shadow-sm hover:shadow-md transition-all">
                            <CardContent className="p-0">
                                <div className="flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x border-b border-border/10">
                                    <div className="p-5 flex-1 space-y-3">
                                        <div className="flex items-center justify-between">
                                            <h3 className="font-semibold text-lg">{app.student?.name}</h3>
                                            <Badge variant="outline" className="font-mono text-xs text-muted-foreground">
                                                {app.student?.cgpa} CGPA
                                            </Badge>
                                        </div>
                                        <div className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                                            <p className="flex items-center gap-2">
                                                <span className="font-medium text-foreground">{app.job?.title}</span> 
                                                <span>at</span>
                                                <span className="font-medium text-primary">{app.job?.company?.name}</span>
                                            </p>
                                            <p className="flex items-center gap-1">
                                                <Calendar className="h-3 w-3" />
                                                Applied on {new Date(app.appliedAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                        {app.resumeUrl && (
                                            <a 
                                                href={app.resumeUrl} 
                                                target="_blank" 
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-1 text-sm font-medium text-blue-500 hover:text-blue-600 dark:text-blue-400 mt-2"
                                            >
                                                <FileText className="h-4 w-4" /> View Resume
                                            </a>
                                        )}
                                    </div>
                                    <div className="p-5 sm:w-[250px] bg-muted/10 flex flex-col justify-center gap-3">
                                        <div className="space-y-1.5">
                                            <label className="text-xs uppercase font-semibold text-muted-foreground">Application Status</label>
                                            <Select 
                                                value={app.status} 
                                                onValueChange={(val) => handleStatusChange(app.id, val)}
                                            >
                                                <SelectTrigger className="w-full bg-background">
                                                    <SelectValue placeholder="Status" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="Pending">Pending</SelectItem>
                                                    <SelectItem value="Shortlisted">Shortlisted</SelectItem>
                                                    <SelectItem value="Selected">Selected</SelectItem>
                                                    <SelectItem value="Rejected">Rejected</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="pt-2">
                                            {app.status === "Selected" && <Badge className="bg-emerald-500 text-white w-full justify-center">Selected</Badge>}
                                            {app.status === "Rejected" && <Badge variant="destructive" className="w-full justify-center">Rejected</Badge>}
                                            {app.status === "Shortlisted" && <Badge className="bg-blue-500 text-white w-full justify-center">Shortlisted</Badge>}
                                            {app.status === "Pending" && <Badge className="bg-muted text-muted-foreground w-full justify-center border-none">Pending Review</Badge>}
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                )}
            </motion.div>
        </div>
    )
}
