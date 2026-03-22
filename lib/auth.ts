import { db } from "@/lib/db"
import { cookies } from "next/headers"

/**
 * Returns the true synced Student profile corresponding to the
 * authenticated User session cookie.
 */
export async function getCurrentStudent() {
    const cookieStore = await cookies()
    const userId = cookieStore.get("userId")?.value

    if (!userId) {
        throw new Error("Unauthorized to access profile")
    }

    const user = await db.user.findUnique({
        where: { id: parseInt(userId) }
    })

    if (!user) {
        throw new Error("Valid user not found")
    }

    // Now pull the actual Student profile linked by email
    let student = await db.student.findUnique({
        where: { email: user.email },
        include: {
            projects: true
        }
    })

    // Fallback: This should normally be created during Registration API
    if (!student) {
        student = await db.student.create({
            data: {
                name: user.name,
                email: user.email,
                branch: "",
                cgpa: 0,
                skills: "",
                placementStatus: "Not Placed"
            },
            include: {
                projects: true
            }
        })
    }

    return student
}
