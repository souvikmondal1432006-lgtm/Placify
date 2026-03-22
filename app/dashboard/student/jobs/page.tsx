"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Building2, Calendar, CheckCircle2, MapPin, Search, Sparkles, Loader2, X, Target } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter, DialogClose } from "@/components/ui/dialog"

// Helper function to calculate skill match percentage
const calculateMatchOptions = (userSkillsStr: string, jobSkillsStr: string) => {
    if (!jobSkillsStr) return 100
    if (!userSkillsStr) return 0
    
    const userSkills = userSkillsStr.toLowerCase().split(',').map(s => s.trim()).filter(s => s)
    const jobSkills = jobSkillsStr.toLowerCase().split(',').map(s => s.trim()).filter(s => s)
    
    if (jobSkills.length === 0) return 100
    
    let matches = 0
    jobSkills.forEach(js => {
        if (userSkills.some(us => js.includes(us) || us.includes(js))) {
            matches++
        }
    })
    
    return Math.round((matches / jobSkills.length) * 100)
}

const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
}

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
}

export default function JobsPage() {
    const [jobs, setJobs] = useState<any[]>([])
    const [appliedJobs, setAppliedJobs] = useState<Set<string>>(new Set())
    const [profile, setProfile] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    
    const [search, setSearch] = useState("")
    const [toast, setToast] = useState<{ message: string; visible: boolean }>({ message: "", visible: false })
    
    // Modal state
    const [selectedJob, setSelectedJob] = useState<any>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isApplying, setIsApplying] = useState(false)

    // Form data for application
    const [formData, setFormData] = useState({
        resumeUrl: "",
        coverLetter: ""
    })

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [jobsRes, appsRes, profileRes] = await Promise.all([
                    fetch("/api/jobs"),
                    fetch("/api/applications/user"),
                    fetch("/api/profile")
                ])
                
                if (jobsRes.ok) {
                    setJobs(await jobsRes.json())
                }
                
                if (appsRes.ok) {
                    const apps = await appsRes.json()
                    const appliedIds = new Set(apps.map((a: any) => a.jobId))
                    setAppliedJobs(appliedIds as Set<string>)
                }

                if (profileRes.ok) {
                    const prof = await profileRes.json()
                    setProfile(prof)
                    setFormData({
                        resumeUrl: prof.resumeUrl || "",
                        coverLetter: ""
                    })
                }
            } catch (error) {
                console.error("Failed to fetch jobs data", error)
            } finally {
                setLoading(false)
            }
        }
        
        fetchData()
    }, [])

    const filteredJobs = jobs.filter(
        (job) => {
            const companyName = job.company?.name || ""
            return companyName.toLowerCase().includes(search.toLowerCase()) ||
            job.title.toLowerCase().includes(search.toLowerCase())
        }
    )

    const openApplyModal = (job: any) => {
        setSelectedJob(job)
        setIsModalOpen(true)
    }

    const submitApplication = async () => {
        if (!selectedJob) return
        
        setIsApplying(true)
        try {
            const res = await fetch("/api/applications", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    jobId: selectedJob.id,
                    resumeUrl: formData.resumeUrl,
                    coverLetter: formData.coverLetter
                })
            })

            if (res.ok) {
                setAppliedJobs((prev) => new Set(prev).add(selectedJob.id))
                setToast({ message: "Application submitted successfully!", visible: true })
                setTimeout(() => setToast({ message: "", visible: false }), 3000)
                setIsModalOpen(false)
            } else {
                const errorData = await res.json()
                alert(errorData.error || "Failed to apply")
            }
        } catch (error) {
            console.error("Application error:", error)
        } finally {
            setIsApplying(false)
        }
    }

    if (loading) {
        return (
            <div className="flex h-[80vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <AnimatePresence>
                {toast.visible && (
                    <motion.div
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -30 }}
                        className="fixed top-6 right-6 z-50 flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-white shadow-lg"
                    >
                        <CheckCircle2 className="h-5 w-5 shrink-0" />
                        <span className="text-sm font-medium">{toast.message}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.div
                className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <div className="space-y-1">
                    <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                        Job Openings
                    </h2>
                    <p className="text-muted-foreground">Browse and apply for upcoming placement drives.</p>
                </div>
                <div className="relative w-full sm:w-auto">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search by company or role..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full sm:w-[300px] pl-9 bg-background focus:border-primary transition-colors"
                    />
                </div>
            </motion.div>

            {filteredJobs.length === 0 && (
                <div className="text-center py-16 text-muted-foreground">
                    <Search className="mx-auto h-10 w-10 mb-3 opacity-30" />
                    <p className="text-lg font-medium">No jobs found</p>
                    <p className="text-sm">Try searching with different keywords.</p>
                </div>
            )}

            <motion.div
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                variants={container}
                initial="hidden"
                animate="show"
            >
                {filteredJobs.map((job) => {
                    const isApplied = appliedJobs.has(job.id)
                    const deadlineDate = new Date(job.deadline).toLocaleDateString()
                    
                    const matchPercent = profile ? calculateMatchOptions(profile.skills, job.skillsRequired) : 0
                    const matchColor = matchPercent >= 75 ? "text-emerald-500 bg-emerald-500/10" : matchPercent >= 50 ? "text-yellow-500 bg-yellow-500/10" : "text-rose-500 bg-rose-500/10"
                    
                    return (
                        <motion.div key={job.id} variants={item}>
                            <Card className="group flex flex-col h-full border border-white/10 bg-black/40 backdrop-blur-xl shadow-sm hover:shadow-lg hover:border-primary/30 transition-all relative overflow-hidden">
                                <CardHeader className="pb-3 relative z-10">
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="flex items-center gap-3 flex-1 min-w-0">
                                            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors`}>
                                                <Building2 className="h-5 w-5 text-primary" />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <CardTitle className="text-base truncate">{job.company?.name || "Unknown Company"}</CardTitle>
                                                <p className="text-sm text-muted-foreground flex items-center gap-1 mt-0.5">
                                                    <span className="truncate">{job.company?.role || "Engineering"}</span>
                                                </p>
                                            </div>
                                        </div>
                                        {profile && job.skillsRequired && (
                                            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${matchColor}`} title="AI Skill Match">
                                                <Target className="h-3 w-3" />
                                                {matchPercent}% Match
                                            </div>
                                        )}
                                    </div>
                                </CardHeader>
                                <CardContent className="flex-1 space-y-4">
                                    <div>
                                        <h3 className="font-semibold text-lg leading-tight">{job.title}</h3>
                                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{job.description}</p>
                                    </div>
                                    <div className="flex items-center gap-1 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                                        <Sparkles className="h-4 w-4" />
                                        {job.salary}
                                    </div>
                                </CardContent>
                                <CardFooter className="border-t pt-4">
                                    <div className="flex w-full items-center justify-between gap-2">
                                        <div className="flex items-center text-xs text-muted-foreground">
                                            <Calendar className="mr-1 h-3 w-3" />
                                            {deadlineDate}
                                        </div>
                                        <Button
                                            size="sm"
                                            disabled={isApplied}
                                            onClick={() => openApplyModal(job)}
                                            className={
                                                isApplied
                                                    ? "bg-emerald-600 hover:bg-emerald-700 text-white cursor-default"
                                                    : ""
                                            }
                                        >
                                            {isApplied ? (
                                                <span className="flex items-center gap-1">
                                                    <CheckCircle2 className="h-3.5 w-3.5" />
                                                    Applied
                                                </span>
                                            ) : (
                                                "Apply Now"
                                            )}
                                        </Button>
                                    </div>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    )
                })}
            </motion.div>

            {/* Application Modal */}
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle>Complete Your Application</DialogTitle>
                        <DialogDescription>
                            Applying for <strong>{selectedJob?.title}</strong> at <strong>{selectedJob?.company?.name}</strong>.
                        </DialogDescription>
                    </DialogHeader>

                    {profile && (
                        <div className="grid gap-4 py-2 mt-2">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <Label className="text-muted-foreground text-xs uppercase">Full Name</Label>
                                    <p className="font-medium text-sm">{profile.name}</p>
                                </div>
                                <div className="space-y-1">
                                    <Label className="text-muted-foreground text-xs uppercase">Email</Label>
                                    <p className="font-medium text-sm">{profile.email}</p>
                                </div>
                                <div className="space-y-1">
                                    <Label className="text-muted-foreground text-xs uppercase">Phone</Label>
                                    <p className="font-medium text-sm">{profile.phone || "Not provided"}</p>
                                </div>
                                <div className="space-y-1">
                                    <Label className="text-muted-foreground text-xs uppercase">CGPA</Label>
                                    <p className="font-medium text-sm text-primary">{profile.cgpa}</p>
                                </div>
                            </div>
                            
                            <div className="space-y-1 mt-2">
                                <Label className="text-muted-foreground text-xs uppercase mb-1 block">Skills</Label>
                                <div className="flex flex-wrap gap-1">
                                    {profile.skills ? profile.skills.split(',').map((s: string, i: number) => (
                                        <Badge variant="secondary" key={i} className="font-normal">{s.trim()}</Badge>
                                    )) : <span className="text-xs text-muted-foreground">No skills added yet</span>}
                                </div>
                            </div>

                            <div className="space-y-2 mt-4">
                                <Label htmlFor="resumeUrl">Resume URL *</Label>
                                <Input 
                                    id="resumeUrl" 
                                    value={formData.resumeUrl} 
                                    onChange={(e) => setFormData({...formData, resumeUrl: e.target.value})}
                                    placeholder="Link to your resume PDF" 
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="coverLetter">Cover Letter (Optional)</Label>
                                <Textarea 
                                    id="coverLetter" 
                                    value={formData.coverLetter}
                                    onChange={(e) => setFormData({...formData, coverLetter: e.target.value})}
                                    placeholder="Why are you a good fit?"
                                    rows={4}
                                />
                            </div>
                        </div>
                    )}

                    <DialogFooter className="mt-4">
                        <DialogClose asChild>
                            <Button variant="outline" type="button" disabled={isApplying}>Cancel</Button>
                        </DialogClose>
                        <Button 
                            onClick={submitApplication} 
                            disabled={isApplying || !formData.resumeUrl}
                        >
                            {isApplying && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Submit Application
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}
