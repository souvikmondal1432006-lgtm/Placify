import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { db } from "@/lib/db"

export async function GET() {
    try {
        const cookieStore = await cookies()
        const userId = cookieStore.get("userId")?.value

        if (!userId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        const user = await db.user.findUnique({
            where: { id: parseInt(userId) }
        })

        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 })
        }

        const { password, ...userData } = user

        return NextResponse.json(userData)
    } catch (error) {
        console.error("API user error:", error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}
