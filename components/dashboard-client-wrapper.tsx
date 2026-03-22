"use client"

import { ApplicationsProvider } from "@/lib/applications-context"
import { ReactNode } from "react"

export function DashboardClientWrapper({ children }: { children: ReactNode }) {
    return <ApplicationsProvider>{children}</ApplicationsProvider>
}
