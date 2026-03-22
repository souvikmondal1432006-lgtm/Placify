"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { OverviewChart } from "@/components/overview-chart"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts"

const placementData = [
    { name: 'CSE', placed: 85, total: 120 },
    { name: 'ECE', placed: 45, total: 80 },
    { name: 'ME', placed: 20, total: 60 },
    { name: 'IT', placed: 70, total: 90 },
    { name: 'CE', placed: 15, total: 50 },
]

export default function AnalyticsPage() {
    return (
        <div className="flex-1 space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Analytics</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Card className="col-span-1 border-0 shadow-sm bg-white/50 dark:bg-black/20">
                    <CardHeader>
                        <CardTitle>Placement by Branch</CardTitle>
                        <CardDescription>Placed vs Total students comparison</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={350}>
                            <BarChart data={placementData}>
                                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                                <Tooltip
                                    cursor={{ fill: 'transparent' }}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                />
                                <Legend />
                                <Bar dataKey="placed" name="Placed" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="total" name="Total Strength" fill="var(--color-primary)" fillOpacity={0.2} radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card className="col-span-1 border-0 shadow-sm bg-white/50 dark:bg-black/20">
                    <CardHeader>
                        <CardTitle>Package Distribution</CardTitle>
                        <CardDescription>Number of offers in each package range</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[350px] flex items-center justify-center text-muted-foreground">
                        {/* Placeholder for Pie Chart or another chart */}
                        Pie Chart Implementation (Coming Soon)
                    </CardContent>
                </Card>
            </div>

            {/* More charts */}
            <Card className="border-0 shadow-sm bg-white/50 dark:bg-black/20">
                <CardHeader>
                    <CardTitle>Recruiters Trend</CardTitle>
                    <CardDescription>Company visits over the last 6 months</CardDescription>
                </CardHeader>
                <CardContent className="h-[300px] flex items-center justify-center text-muted-foreground">
                    Line Chart Implementation (Coming Soon)
                </CardContent>
            </Card>
        </div>
    )
}
