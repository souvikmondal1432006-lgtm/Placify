"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { Loader2, CheckCircle2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export default function PostJobPage() {
    const [date, setDate] = useState<Date>()
    const [title, setTitle] = useState("")
    const [salary, setSalary] = useState("")
    const [description, setDescription] = useState("")
    const [skills, setSkills] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [toast, setToast] = useState({ message: "", visible: false })

    const handleSubmit = async () => {
        if (!title || !salary || !description || !date) {
            alert("Please fill all required fields and select a deadline.")
            return
        }

        setIsSubmitting(true)

        try {
            const res = await fetch("/api/jobs", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title,
                    salary,
                    description,
                    skillsRequired: skills,
                    deadline: date.toISOString()
                })
            })

            if (res.ok) {
                setToast({ message: "Job successfully posted!", visible: true })
                setTimeout(() => {
                    setToast({ message: "", visible: false })
                    window.location.href = "/dashboard/recruiter"
                }, 2000)
            } else {
                const data = await res.json()
                alert(data.error || "Failed to post job")
            }
        } catch (error) {
            console.error(error)
            alert("An error occurred")
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Post a New Job</h2>
                <p className="text-muted-foreground">Fill in the details to create a new job opening.</p>
            </div>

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

            <Card>
                <CardHeader>
                    <CardTitle>Job Details</CardTitle>
                    <CardDescription>
                        Provide comprehensive information about the role.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="title">Job Title *</Label>
                        <Input id="title" placeholder="e.g. Senior Frontend Engineer" value={title} onChange={(e) => setTitle(e.target.value)} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="salary">Salary / Package (LPA) *</Label>
                        <Input id="salary" placeholder="e.g. 18 - 24 LPA" value={salary} onChange={(e) => setSalary(e.target.value)} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="description">Job Description *</Label>
                        <Textarea
                            id="description"
                            placeholder="Describe the role responsibilities and requirements..."
                            className="min-h-[150px]"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="skills">Required Skills</Label>
                        <Input id="skills" placeholder="e.g. React, Node.js, Next.js (Comma separated)" value={skills} onChange={(e) => setSkills(e.target.value)} />
                    </div>

                    <div className="grid gap-2">
                        <Label>Application Deadline</Label>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    variant={"outline"}
                                    className={cn(
                                        "w-full justify-start text-left font-normal",
                                        !date && "text-muted-foreground"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                                <Calendar
                                    mode="single"
                                    selected={date}
                                    onSelect={setDate}
                                    initialFocus
                                />
                            </PopoverContent>
                        </Popover>
                    </div>
                </CardContent>
                <CardFooter className="justify-end space-x-2">
                    <Button variant="ghost" onClick={() => window.history.back()} type="button">Cancel</Button>
                    <Button onClick={handleSubmit} disabled={isSubmitting}>
                        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Create Job Posting
                    </Button>
                </CardFooter>
            </Card>
        </div>
    )
}
