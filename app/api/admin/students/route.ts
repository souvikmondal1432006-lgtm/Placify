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
            return NextResponse.json({ error: "Only admins can view students" }, { status: 403 })
        }

        const students = await db.student.findMany({
            orderBy: { createdAt: "desc" }
        })

        return NextResponse.json(students)
    } catch (error) {
        console.error("Fetch Students error:", error)
        return NextResponse.json({ error: "Failed to securely fetch students" }, { status: 500 })
    }
}
