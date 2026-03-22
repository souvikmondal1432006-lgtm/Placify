import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { cookies } from "next/headers"

export async function GET() {
    try {
        const cookieStore = await cookies()
        const userId = cookieStore.get("userId")?.value
        const userRole = cookieStore.get("userRole")?.value

        if (!userId || !userRole) {
            return NextResponse.json({ error: "Unauthorized access" }, { status: 401 })
        }

        const user = await db.user.findUnique({ where: { id: parseInt(userId) } })
        
        if (!user) {
            return NextResponse.json({ error: "Invalid user session" }, { status: 401 })
        }

        let jobs = []

        if (userRole === "recruiter") {
            // Recruiters only see jobs posted by their specific company
            if (!user.companyId) {
                // Failsafe for unlinked recruiters
                return NextResponse.json([])
            }
            jobs = await db.job.findMany({
                where: { companyId: user.companyId },
                include: { company: true },
                orderBy: { createdAt: "desc" }
            })
        } else {
            // Students and Admins see all active jobs
            jobs = await db.job.findMany({
                include: { company: true },
                orderBy: { createdAt: "desc" }
            })
        }

        return NextResponse.json(jobs)
    } catch (error) {
        console.error("Fetch Jobs error:", error)
        return NextResponse.json({ error: "Failed to securely fetch jobs" }, { status: 500 })
    }
}

export async function POST(req: Request) {
    try {
        const cookieStore = await cookies()
        const userId = cookieStore.get("userId")?.value

        if (!userId) {
            return NextResponse.json({ error: "Unauthorized access" }, { status: 401 })
        }

        const user = await db.user.findUnique({ where: { id: parseInt(userId) } })
        
        if (!user || user.role !== "recruiter") {
            return NextResponse.json({ error: "Only authorized recruiters can post jobs" }, { status: 403 })
        }

        // Auto-heal missing companyId for testing
        let companyId = user.companyId
        if (!companyId) {
            let company = await db.company.findFirst()
            if (!company) {
                company = await db.company.create({
                    data: { name: "Demo Company", role: "Various", package: 15, eligibilityCgpa: 7, driveDate: new Date() }
                })
            }
            await db.user.update({ where: { id: user.id }, data: { companyId: company.id } })
            companyId = company.id
        }

        const body = await req.json()
        const { title, description, salary, skillsRequired, deadline } = body

        if (!title || !description || !salary || !deadline) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
        }

        const newJob = await db.job.create({
            data: {
                companyId: companyId,
                title,
                description,
                salary,
                skillsRequired: skillsRequired || "",
                deadline: new Date(deadline)
            }
        })

        return NextResponse.json(newJob, { status: 201 })
    } catch (error) {
        console.error("Post Job error:", error)
        return NextResponse.json({ error: "Failed to post job" }, { status: 500 })
    }
}
