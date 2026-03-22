"use client"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, Eye, CheckCircle, XCircle, CheckCircle2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import { useEffect, useState } from "react"
import { Loader2 } from "lucide-react"

export default function ApplicantsPage() {
    const [applicants, setApplicants] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState("")
    const [updatingId, setUpdatingId] = useState<string | null>(null)
    const [toast, setToast] = useState<{ message: string; type: 'success'|'error'; visible: boolean }>({ message: "", type: 'success', visible: false })

    useEffect(() => {
        fetch("/api/recruiter/applicants")
            .then(res => res.json())
            .then(data => {
                if(Array.isArray(data)) setApplicants(data)
            })
            .catch(err => console.error(err))
            .finally(() => setLoading(false))
    }, [])

    const handleStatusUpdate = async (applicationId: string, newStatus: string) => {
        setUpdatingId(applicationId)
        try {
            const res = await fetch("/api/recruiter/applicants", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ applicationId, status: newStatus })
            })
            if (res.ok) {
                setApplicants(prev => prev.map(app => 
                    app.id === applicationId ? { ...app, status: newStatus } : app
                ))
                setToast({ message: `Applicant marked as ${newStatus}`, type: 'success', visible: true })
            } else {
                setToast({ message: "Failed to update status.", type: 'error', visible: true })
            }
            setTimeout(() => setToast(prev => ({ ...prev, visible: false })), 3000)
        } catch (error) {
            console.error(error)
            setToast({ message: "An error occurred.", type: 'error', visible: true })
            setTimeout(() => setToast(prev => ({ ...prev, visible: false })), 3000)
        } finally {
            setUpdatingId(null)
        }
    }

    const filteredApplicants = applicants.filter(app => 
        app.student?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.job?.title?.toLowerCase().includes(searchQuery.toLowerCase())
    )

    if (loading) {
        return (
            <div className="flex h-[80vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }
    return (
        <div className="space-y-6 relative">
            <AnimatePresence>
                {toast.visible && (
                    <motion.div
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -30 }}
                        className={`fixed top-6 right-6 z-50 flex items-center gap-2 rounded-lg px-4 py-3 text-white shadow-lg ${toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'}`}
                    >
                        {toast.type === 'success' ? <CheckCircle2 className="h-5 w-5 shrink-0" /> : <XCircle className="h-5 w-5 shrink-0" />}
                        <span className="text-sm font-medium">{toast.message}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.div
                className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Applicants</h2>
                    <p className="text-muted-foreground">Review and manage candidate applications</p>
                </div>
            </motion.div>

            <Card className="border border-white/10 bg-black/40 backdrop-blur-xl shadow-md overflow-hidden">
                <CardHeader className="relative z-10 border-b border-white/5 bg-white/5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <CardTitle>Candidate List</CardTitle>
                            <CardDescription>All applications for your job postings</CardDescription>
                        </div>
                        <div className="relative w-full sm:w-auto">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search by name or role..."
                                className="w-full sm:w-[250px] pl-9"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    {filteredApplicants.length === 0 ? (
                        <div className="text-center py-12 text-muted-foreground">
                            No active applicants found.
                        </div>
                    ) : (
                    <div className="rounded-md border overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Branch</TableHead>
                                    <TableHead>CGPA</TableHead>
                                    <TableHead>Applied For</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredApplicants.map((applicant) => (
                                    <TableRow key={applicant.id}>
                                        <TableCell className="font-medium">{applicant.student?.name}</TableCell>
                                        <TableCell>{applicant.student?.branch}</TableCell>
                                        <TableCell>{applicant.student?.cgpa}</TableCell>
                                        <TableCell>{applicant.job?.title}</TableCell>
                                        <TableCell>
                                            <Badge
                                                variant={
                                                    applicant.status === "Selected" ? "default" :
                                                    applicant.status === "Shortlisted" ? "secondary" :
                                                        applicant.status === "Rejected" ? "destructive" : "outline"
                                                }
                                                className={applicant.status === "Selected" ? "bg-emerald-500 hover:bg-emerald-600 border-0" : ""}
                                            >
                                                {updatingId === applicant.id ? <Loader2 className="h-3 w-3 animate-spin mr-1 inline"/> : null}
                                                {applicant.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-1">
                                                {applicant.status === "Pending" && (
                                                    <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50" onClick={() => handleStatusUpdate(applicant.id, "Shortlisted")} disabled={updatingId === applicant.id}>
                                                        Shortlist
                                                    </Button>
                                                )}
                                                {applicant.status === "Shortlisted" && (
                                                    <Button variant="ghost" size="sm" className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50" onClick={() => handleStatusUpdate(applicant.id, "Selected")} disabled={updatingId === applicant.id}>
                                                        Select
                                                    </Button>
                                                )}
                                                {applicant.status !== "Rejected" && applicant.status !== "Selected" && (
                                                    <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => handleStatusUpdate(applicant.id, "Rejected")} disabled={updatingId === applicant.id}>
                                                        Reject
                                                    </Button>
                                                )}
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
