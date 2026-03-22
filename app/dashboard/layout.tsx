import { Sidebar } from "@/components/sidebar"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen w-full bg-background">
            <Sidebar />
            <main className="flex-1 md:ml-60 lg:ml-64 min-h-screen">
                <div className="container mx-auto p-6 lg:p-8 max-w-7xl">
                    {children}
                </div>
            </main>
        </div>
    )
}
