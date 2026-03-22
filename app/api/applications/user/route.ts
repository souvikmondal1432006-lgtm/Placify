import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { getCurrentStudent } from "@/lib/auth"

export async function GET() {
    try {
        const student = await getCurrentStudent()

        // Fetch applications including the related Job and Company info
        const applications = await db.application.findMany({
            where: { studentId: student.id },
            include: {
                job: {
                    include: {
                        company: true
                    }
                }
            },
            orderBy: {
                appliedAt: 'desc'
            }
        })

        return NextResponse.json(applications)
    } catch (error) {
        console.error("Fetch Applications error:", error)
        return NextResponse.json({ error: "Failed to fetch applications" }, { status: 500 })
    }
}
