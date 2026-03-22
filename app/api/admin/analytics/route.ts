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
        
        if (!user || user.role !== "admin") {
            return NextResponse.json({ error: "Only admins can view platform analytics" }, { status: 403 })
        }

        const [totalStudents, placedStudents, activeCompanies, openJobs, recentApplications] = await Promise.all([
            db.student.count(),
            db.student.count({ where: { placementStatus: 'Placed' } }),
            db.company.count(),
            db.job.count(),
            db.application.findMany({
                take: 5,
                include: { student: true, job: { include: { company: true } } },
                orderBy: { appliedAt: "desc" }
            })
        ])

        return NextResponse.json({
            totalStudents,
            placedStudents,
            placedPercentage: totalStudents > 0 ? Math.round((placedStudents / totalStudents) * 100) : 0,
            activeCompanies,
            openJobs,
            recentApplications
        })
    } catch (error) {
        console.error("Fetch Analytics error:", error)
        return NextResponse.json({ error: "Failed to securely fetch platform analytics" }, { status: 500 })
    }
}
