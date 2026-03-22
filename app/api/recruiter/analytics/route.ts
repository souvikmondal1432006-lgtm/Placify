import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { cookies } from "next/headers"

export async function GET() {
    try {
        const cookieStore = await cookies()
        const userId = cookieStore.get("userId")?.value

        if (!userId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        const user = await db.user.findUnique({ where: { id: parseInt(userId) } })
        
        if (!user || user.role !== "recruiter" || !user.companyId) {
            return NextResponse.json({ error: "Unauthorized or missing company mapping" }, { status: 403 })
        }

        // Fetch stats
        const [activeJobs, applications] = await Promise.all([
            db.job.count({ where: { companyId: user.companyId } }),
            db.application.findMany({
                where: { job: { companyId: user.companyId } },
                include: { student: true, job: true },
                orderBy: { appliedAt: "desc" }
            })
        ])

        const totalApplicants = applications.length
        const shortlisted = applications.filter(a => a.status === "Shortlisted").length
        
        // Take top 5 recent
        const recentApplicants = applications.slice(0, 5)

        return NextResponse.json({
            activeJobs,
            totalApplicants,
            shortlisted,
            recentApplicants
        })
    } catch (error) {
        console.error("Recruiter Analytics error:", error)
        return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 })
    }
}
