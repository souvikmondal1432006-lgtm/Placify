"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Upload, Save, Loader2, Plus, Trash2, CheckCircle2, FileText, Sparkles } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export default function ProfilePage() {
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [parsing, setParsing] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)
    const [toast, setToast] = useState<{ message: string; visible: boolean }>({ message: "", visible: false })
    
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        registerNumber: "",
        address: "",
        linkedinUrl: "",
        githubUrl: "",
        collegeName: "",
        branch: "",
        semester: "",
        passingYear: "",
        cgpa: "",
        skills: "",
        resumeUrl: "",
        placementStatus: "Not Placed"
    })

    const [projects, setProjects] = useState<any[]>([])

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await fetch("/api/profile")
                if (res.ok) {
                    const data = await res.json()
                    setFormData({
                        name: data.name || "",
                        email: data.email || "",
                        phone: data.phone || "",
                        registerNumber: data.registerNumber || "",
                        address: data.address || "",
                        linkedinUrl: data.linkedinUrl || "",
                        githubUrl: data.githubUrl || "",
                        collegeName: data.collegeName || "",
                        branch: data.branch || "",
                        semester: data.semester?.toString() || "",
                        passingYear: data.passingYear?.toString() || "",
                        cgpa: data.cgpa?.toString() || "",
                        skills: data.skills || "",
                        resumeUrl: data.resumeUrl || "",
                        placementStatus: data.placementStatus || "Not Placed"
                    })
                    setProjects(data.projects || [])
                }
            } catch (error) {
                console.error("Failed to load profile", error)
            } finally {
                setLoading(false)
            }
        }
        fetchProfile()
    }, [])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value })
    }

    const handleProjectChange = (index: number, field: string, value: string) => {
        const newProjects = [...projects]
        newProjects[index] = { ...newProjects[index], [field]: value }
        setProjects(newProjects)
    }

    const addProject = () => {
        setProjects([...projects, { title: "", description: "", link: "" }])
    }

    const removeProject = (index: number) => {
        setProjects(projects.filter((_, i) => i !== index))
    }

    const handleSave = async () => {
        setSaving(true)
        try {
            const res = await fetch("/api/profile", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    semester: formData.semester ? parseInt(formData.semester) : null,
                    passingYear: formData.passingYear ? parseInt(formData.passingYear) : null,
                    cgpa: formData.cgpa ? parseFloat(formData.cgpa) : null,
                    projects
                })
            })

            if (res.ok) {
                setToast({ message: "Profile saved successfully!", visible: true })
                setTimeout(() => setToast({ message: "", visible: false }), 3000)
            } else {
                alert("Failed to save profile.")
            }
        } catch (error) {
            console.error("Save error:", error)
        } finally {
            setSaving(false)
        }
    }

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        setParsing(true)
        try {
            const formDataPayload = new FormData()
            formDataPayload.append("resume", file)
            
            const res = await fetch("/api/upload", {
                method: "POST",
                body: formDataPayload
            })

            if (res.ok) {
                const parsed = await res.json()
                
                // Keep the old values if parser didn't find anything
                let updatedEmail = formData.email
                let updatedSkills = formData.skills
                
                if (parsed.email) updatedEmail = parsed.email
                if (parsed.skills) {
                    updatedSkills = formData.skills ? `${formData.skills}, ${parsed.skills}` : parsed.skills
                }

                setFormData(prev => ({
                    ...prev,
                    email: updatedEmail,
                    skills: updatedSkills,
                    // Typically you'd upload this file to S3/Cloudinary and store the URL here.
                    // For now, we simulate success.
                    resumeUrl: "https://your-storage.com/uploaded-resume.pdf" 
                }))

                setToast({ message: "AI Parsed: Email & Skills auto-filled!", visible: true })
                setTimeout(() => setToast({ message: "", visible: false }), 4000)
            } else {
                alert("Failed to parse resume.")
            }
        } catch (error) {
            console.error("Parse error:", error)
        } finally {
            setParsing(false)
            if (fileInputRef.current) fileInputRef.current.value = ""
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
        <div className="space-y-6 pb-20">
            {/* Toast Notification */}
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
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h2 className="text-3xl font-bold tracking-tight">Profile</h2>
                <p className="text-muted-foreground">Manage your personal and academic information</p>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-0 shadow-md md:col-span-2">
                    <CardHeader>
                        <CardTitle>Personal Information</CardTitle>
                        <CardDescription>Update your basic and contact details</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input id="name" value={formData.name} onChange={handleChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" value={formData.email} onChange={handleChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone</Label>
                                <Input id="phone" value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="registerNumber">Register Number</Label>
                                <Input id="registerNumber" value={formData.registerNumber} onChange={handleChange} placeholder="RA2111..." />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="address">Address</Label>
                                <Input id="address" value={formData.address} onChange={handleChange} placeholder="City, State" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="linkedinUrl">LinkedIn URL</Label>
                                <Input id="linkedinUrl" value={formData.linkedinUrl} onChange={handleChange} placeholder="https://linkedin.com/in/..." />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="githubUrl">GitHub URL</Label>
                                <Input id="githubUrl" value={formData.githubUrl} onChange={handleChange} placeholder="https://github.com/..." />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-0 shadow-md md:col-span-2">
                    <CardHeader>
                        <CardTitle>Academic Details</CardTitle>
                        <CardDescription>Your educational background</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 sm:grid-cols-3">
                            <div className="space-y-2 sm:col-span-3">
                                <Label htmlFor="collegeName">College Name</Label>
                                <Input id="collegeName" value={formData.collegeName} onChange={handleChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="branch">Branch</Label>
                                <Input id="branch" value={formData.branch} onChange={handleChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="semester">Current Semester</Label>
                                <Input id="semester" type="number" value={formData.semester} onChange={handleChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="passingYear">Passing Year</Label>
                                <Input id="passingYear" type="number" value={formData.passingYear} onChange={handleChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="cgpa">CGPA</Label>
                                <Input id="cgpa" type="number" step="0.01" value={formData.cgpa} onChange={handleChange} />
                            </div>
                            <div className="space-y-2 sm:col-span-2">
                                <Label>Placement Status</Label>
                                <div className="pt-2">
                                    <Badge className={formData.placementStatus === "Placed" ? "bg-emerald-500 text-white" : "bg-muted text-muted-foreground"}>
                                        {formData.placementStatus}
                                    </Badge>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-0 shadow-md md:col-span-2">
                    <CardHeader>
                        <CardTitle>Skills & Resume</CardTitle>
                        <CardDescription>Showcase your abilities</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="skills">Skills (Comma separated)</Label>
                            <Textarea
                                id="skills"
                                placeholder="React, Node.js, Python..."
                                value={formData.skills}
                                onChange={handleChange}
                                rows={3}
                            />
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <Label>Projects</Label>
                                <Button type="button" variant="outline" size="sm" onClick={addProject}>
                                    <Plus className="h-4 w-4 mr-1" /> Add Project
                                </Button>
                            </div>
                            {projects.map((proj, idx) => (
                                <div key={idx} className="p-4 border rounded-lg space-y-4 relative group">
                                    <Button 
                                        type="button" 
                                        variant="ghost" 
                                        size="icon" 
                                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-destructive"
                                        onClick={() => removeProject(idx)}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label>Title</Label>
                                            <Input value={proj.title} onChange={(e) => handleProjectChange(idx, "title", e.target.value)} placeholder="E-commerce App" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Project Link</Label>
                                            <Input value={proj.link} onChange={(e) => handleProjectChange(idx, "link", e.target.value)} placeholder="https://..." />
                                        </div>
                                        <div className="space-y-2 sm:col-span-2">
                                            <Label>Description</Label>
                                            <Textarea value={proj.description} onChange={(e) => handleProjectChange(idx, "description", e.target.value)} placeholder="Built using Next.js and Tailwind..." rows={2} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {projects.length === 0 && (
                                <p className="text-sm text-muted-foreground italic">No projects added yet.</p>
                            )}
                        </div>

                        <div className="space-y-4 pt-4 border-t">
                            <div className="flex items-center justify-between">
                                <Label>Resume Upload</Label>
                                <Badge className="bg-primary/20 text-primary hover:bg-primary/30 flex items-center gap-1">
                                    <Sparkles className="h-3 w-3" /> AI Parsing
                                </Badge>
                            </div>
                            
                            <div className="flex flex-col gap-2 sm:flex-row">
                                <input 
                                    type="file" 
                                    accept=".pdf" 
                                    className="hidden" 
                                    ref={fileInputRef}
                                    onChange={handleFileUpload}
                                />
                                <Button 
                                    variant="outline" 
                                    className="w-full sm:flex-1" 
                                    onClick={() => fileInputRef.current?.click()}
                                    disabled={parsing}
                                    type="button"
                                >
                                    {parsing ? (
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    ) : (
                                        <Upload className="mr-2 h-4 w-4" />
                                    )}
                                    {parsing ? "Parsing Resume..." : "Upload Resume PDF"}
                                </Button>
                                {formData.resumeUrl && (
                                    <Button variant="secondary" className="w-full sm:w-auto" type="button" onClick={() => window.open(formData.resumeUrl, '_blank')}>
                                        <FileText className="mr-2 h-4 w-4" /> View Current
                                    </Button>
                                )}
                            </div>
                            
                            <div className="space-y-2 mt-4">
                                <Label htmlFor="resumeUrl">Resume Custom URL</Label>
                                <Input 
                                    id="resumeUrl" 
                                    value={formData.resumeUrl} 
                                    onChange={handleChange} 
                                    placeholder="Link to Google Drive / PDF" 
                                />
                                <p className="text-xs text-muted-foreground pt-1">You can upload a PDF above to extract details, or manually paste a public PDF link here.</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="flex justify-end sticky bottom-6 bg-background/80 backdrop-blur pb-2 pt-4">
                <Button size="lg" className="w-full sm:w-[250px] shadow-lg" onClick={handleSave} disabled={saving}>
                    {saving ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Save className="mr-2 h-4 w-4" />
                            Save Changes
                        </>
                    )}
                </Button>
            </div>
        </div>
    )
}
