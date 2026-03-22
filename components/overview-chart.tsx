"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts"
import { motion } from "framer-motion"

const data = [
    { name: "CSE", total: 120, placed: 85 },
    { name: "ECE", total: 80, placed: 45 },
    { name: "ME", total: 60, placed: 20 },
    { name: "IT", total: 90, placed: 70 },
    { name: "CE", total: 50, placed: 15 },
]

export function OverviewChart() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full"
        >
            <ResponsiveContainer width="100%" height={320}>
                <BarChart
                    data={data}
                    margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                    barGap={8}
                    barCategoryGap="20%"
                >
                    <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#374151"
                        opacity={0.3}
                        vertical={false}
                    />
                    <XAxis
                        dataKey="name"
                        stroke="#9ca3af"
                        fontSize={13}
                        tickLine={false}
                        axisLine={false}
                        dy={10}
                    />
                    <YAxis
                        stroke="#9ca3af"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        width={40}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: "#1f2937",
                            border: "1px solid #374151",
                            borderRadius: "8px",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                            color: "#f9fafb"
                        }}
                        labelStyle={{
                            color: "#f9fafb",
                            fontWeight: 600,
                            marginBottom: "4px",
                        }}
                        cursor={{ fill: "#374151", opacity: 0.2 }}
                    />
                    <Bar
                        dataKey="total"
                        fill="#6366f1"
                        radius={[6, 6, 0, 0]}
                        opacity={0.4}
                        name="Total Students"
                    />
                    <Bar
                        dataKey="placed"
                        fill="#10b981"
                        radius={[6, 6, 0, 0]}
                        name="Placed Students"
                    />
                </BarChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-6 mt-4 text-sm">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#6366f1', opacity: 0.4 }} />
                    <span className="text-muted-foreground">Total Students</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#10b981' }} />
                    <span className="text-muted-foreground">Placed Students</span>
                </div>
            </div>
        </motion.div>
    )
}
