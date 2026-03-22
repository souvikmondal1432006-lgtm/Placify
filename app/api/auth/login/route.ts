import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { db } from "@/lib/db"
import bcrypt from "bcryptjs"

export async function POST(req: Request) {
    try {
        const body = await req.json()
        const { email, password } = body

        if (!email || !password) {
            return NextResponse.json({ error: "Missing email or password" }, { status: 400 })
        }

        // 1. Query MySQL database
        const user = await db.user.findUnique({
            where: { email }
        })

        if (!user) {
            return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
        }

        // 2. Compare password using bcrypt
        const passwordMatch = await bcrypt.compare(password, user.password)

        if (!passwordMatch) {
            return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
        }

        // 3. Prevent sending the hashed password to the frontend
        const { password: _, ...userData } = user

        // 4. Set a secure cookie for Backend Auth (Optional flow compliance)
        const cookieStore = await cookies()
        cookieStore.set("userId", userData.id.toString(), { path: '/' })
        cookieStore.set("userRole", userData.role, { path: '/' })

        // 5. Send JSON response so frontend can save to localStorage
        return NextResponse.json(userData)

    } catch (error) {
        console.error("Login Error:", error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}
