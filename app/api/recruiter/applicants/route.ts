import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { cookies } from "next/headers"

export async function GET() {
    try {
        const cookieStore = await cookies()
        const userId = cookieStore.get("userId")?.value

        if (!userId) {
            return NextResponse.json({ error: "Unauthorized access" }, { status: 401 })
        }

        const user = await db.user.findUnique({ where: { id: parseInt(userId) } })
        
        if (!user || user.role !== "recruiter" || !user.companyId) {
            return NextResponse.json({ error: "Only authorized recruiters can view applicants" }, { status: 403 })
        }

        const applicants = await db.application.findMany({
            where: { job: { companyId: user.companyId } },
            include: { student: true, job: true },
            orderBy: { appliedAt: "desc" }
        })

        return NextResponse.json(applicants)
    } catch (error) {
        console.error("Fetch Applicants error:", error)
        return NextResponse.json({ error: "Failed to securely fetch applicants" }, { status: 500 })
    }
}

export async function PUT(req: Request) {
    try {
        const cookieStore = await cookies()
        const userId = cookieStore.get("userId")?.value

        if (!userId) {
            return NextResponse.json({ error: "Unauthorized access" }, { status: 401 })
        }

        const user = await db.user.findUnique({ where: { id: parseInt(userId) } })
        if (!user || user.role !== "recruiter" || !user.companyId) {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 })
        }

        const body = await req.json()
        const { applicationId, status } = body

        if (!applicationId || !status) {
            return NextResponse.json({ error: "Missing parameters" }, { status: 400 })
        }

        // Must verify that this application actually belongs to a job posted by this recruiter's company
        const existingApp = await db.application.findUnique({ 
            where: { id: applicationId },
            include: { job: true } 
        })

        if (!existingApp || existingApp.job.companyId !== user.companyId) {
             return NextResponse.json({ error: "Application not found or access denied" }, { status: 403 })
        }

        const updatedApp = await db.application.update({
            where: { id: applicationId },
            data: { status }
        })

        return NextResponse.json(updatedApp)
    } catch (error) {
        console.error("Update Status error:", error)
        return NextResponse.json({ error: "Failed to update status" }, { status: 500 })
    }
}
