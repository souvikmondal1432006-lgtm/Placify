import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { getCurrentStudent } from "@/lib/auth"

export async function POST(req: Request) {
    try {
        const student = await getCurrentStudent()
        const data = await req.json()

        const { jobId, resumeUrl, coverLetter } = data

        if (!jobId) {
            return NextResponse.json({ error: "Job ID is required" }, { status: 400 })
        }

        // Check if application already exists to prevent duplicates
        const existing = await db.application.findUnique({
            where: {
                studentId_jobId: {
                    studentId: student.id,
                    jobId: jobId
                }
            }
        })

        if (existing) {
            return NextResponse.json({ error: "Already applied to this job" }, { status: 400 })
        }

        // Create the application
        const application = await db.application.create({
            data: {
                studentId: student.id,
                jobId: jobId,
                resumeUrl: resumeUrl || student.resumeUrl,
                coverLetter: coverLetter || "",
                status: "Pending" // Default status
            }
        })

        return NextResponse.json(application, { status: 201 })
    } catch (error) {
        console.error("Create Application error:", error)
        return NextResponse.json({ error: "Failed to create application" }, { status: 500 })
    }
}
