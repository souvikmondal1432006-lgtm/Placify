import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { getCurrentStudent } from "@/lib/auth"

export async function GET() {
    try {
        const student = await getCurrentStudent()
        return NextResponse.json(student)
    } catch (error) {
        console.error("Profile GET error:", error)
        return NextResponse.json({ error: "Failed to fetch profile" }, { status: 500 })
    }
}

export async function PUT(req: Request) {
    try {
        const student = await getCurrentStudent()
        const data = await req.json()

        // Extract projects from the payload if present
        const { projects, ...studentData } = data

        const updatedStudent = await db.student.update({
            where: { id: student.id },
            data: {
                ...studentData,
                // Assuming we want to wipe and replace projects for simplicity, 
                // or we could use connect/disconnect. 
                // A better approach is to delete all existing projects and recreate them if provided
                ...(projects && {
                    projects: {
                        deleteMany: {},
                        create: projects.map((p: any) => ({
                            title: p.title,
                            description: p.description,
                            link: p.link
                        }))
                    }
                })
            },
            include: {
                projects: true
            }
        })

        return NextResponse.json(updatedStudent)
    } catch (error) {
        console.error("Profile PUT error:", error)
        return NextResponse.json({ error: "Failed to update profile" }, { status: 500 })
    }
}
