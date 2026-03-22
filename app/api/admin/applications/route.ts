import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET() {
    try {
        const applications = await db.application.findMany({
            include: {
                student: true,
                job: {
                    include: { company: true }
                }
            },
            orderBy: {
                appliedAt: 'desc'
            }
        })
        return NextResponse.json(applications)
    } catch (error) {
        console.error("Fetch Admin Apps Error:", error)
        return NextResponse.json({ error: "Failed to fetch applications" }, { status: 500 })
    }
}

export async function PUT(req: Request) {
    try {
        const { id, status } = await req.json()
        
        if (!id || !status) {
            return NextResponse.json({ error: "Missing ID or Status" }, { status: 400 })
        }

        const updated = await db.application.update({
            where: { id },
            data: { status }
        })

        return NextResponse.json(updated)
    } catch (error) {
        console.error("Update Admin Apps Error:", error)
        return NextResponse.json({ error: "Failed to update application" }, { status: 500 })
    }
}
