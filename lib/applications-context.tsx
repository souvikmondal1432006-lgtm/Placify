"use client"

import { createContext, useContext, useEffect, useState, ReactNode } from "react"

export type AppliedJob = {
    id: number
    company: string
    role: string
    location: string
    package: string
    type: string
    skills: string[]
    appliedDate: string  // ISO date string
}

type ApplicationsContextType = {
    appliedJobs: AppliedJob[]
    isApplied: (jobId: number) => boolean
    applyToJob: (job: Omit<AppliedJob, "appliedDate">) => void
}

const ApplicationsContext = createContext<ApplicationsContextType | null>(null)

const STORAGE_KEY = "placify_applied_jobs"

export function ApplicationsProvider({ children }: { children: ReactNode }) {
    const [appliedJobs, setAppliedJobs] = useState<AppliedJob[]>([])

    // Load from localStorage on mount
    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY)
            if (stored) {
                setAppliedJobs(JSON.parse(stored))
            }
        } catch {
            // ignore parse errors
        }
    }, [])

    const isApplied = (jobId: number) => appliedJobs.some((j) => j.id === jobId)

    const applyToJob = (job: Omit<AppliedJob, "appliedDate">) => {
        if (isApplied(job.id)) return
        const newJob: AppliedJob = {
            ...job,
            appliedDate: new Date().toISOString(),
        }
        setAppliedJobs((prev) => {
            const updated = [...prev, newJob]
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
            } catch { /* ignore */ }
            return updated
        })
    }

    return (
        <ApplicationsContext.Provider value={{ appliedJobs, isApplied, applyToJob }}>
            {children}
        </ApplicationsContext.Provider>
    )
}

export function useApplications() {
    const ctx = useContext(ApplicationsContext)
    if (!ctx) throw new Error("useApplications must be used within ApplicationsProvider")
    return ctx
}
