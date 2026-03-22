import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { db } from "@/lib/db"
import bcrypt from "bcryptjs"

export async function POST(req: Request) {
    try {
        const body = await req.json()
        const { name, email, password, role } = body

        if (!name || !email || !password || !role) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
        }

        const existingUser = await db.user.findUnique({ where: { email } })
        if (existingUser) {
            return NextResponse.json({ error: "User already exists with this email" }, { status: 409 })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await db.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role,
                imageUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name.replace(/ /g, '')}`
            }
        })

        if (role === 'student') {
            let collegeName = ""
            if (email.toLowerCase().endsWith("@srmist.edu.in")) {
                collegeName = "SRM Institute of Science and Technology"
            }

            // Also check if they already exist in Student table (just in case)
            const existingStudent = await db.student.findUnique({ where: { email } })
            if (!existingStudent) {
                await db.student.create({
                    data: {
                        name,
                        email,
                        collegeName: collegeName || null,
                        branch: "",
                        cgpa: 0,
                        skills: "",
                        placementStatus: "Not Placed"
                    }
                })
            }
        } else if (role === 'recruiter') {
            // Auto-assign to a company for demonstration purposes so they can post jobs
            let company = await db.company.findFirst()
            if (!company) {
                company = await db.company.create({
                    data: { name: "Demo Company", role: "Various", package: 15, eligibilityCgpa: 7, driveDate: new Date() }
                })
            }
            await db.user.update({
                where: { id: user.id },
                data: { companyId: company.id }
            })
        }

        const { password: _, ...userData } = user

        const cookieStore = await cookies()
        cookieStore.set("userId", userData.id.toString(), { path: '/' })
        cookieStore.set("userRole", userData.role, { path: '/' })

        return NextResponse.json(userData)

    } catch (error) {
        console.error("Registration Error:", error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}
