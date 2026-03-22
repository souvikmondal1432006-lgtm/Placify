import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MoreHorizontal } from "lucide-react"

const jobs = [
    {
        id: 1,
        company: "Google",
        role: "Frontend Engineer",
        location: "Bangalore",
        package: "24 LPA",
        status: "Active",
        applicants: 120,
    },
    {
        id: 2,
        company: "Microsoft",
        role: "Backend Engineer",
        location: "Hyderabad",
        package: "45 LPA",
        status: "Active",
        applicants: 95,
    },
    {
        id: 3,
        company: "Amazon",
        role: "SDE Intern",
        location: "Remote",
        package: "80K / mo",
        status: "Closed",
        applicants: 240,
    },
]

export default function AdminJobsPage() {
    return (
        <div className="flex-1 space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Jobs</h2>
                {/* Filters */}
            </div>

            <div className="rounded-md border bg-white dark:bg-black/20">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Company</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead>Package</TableHead>
                            <TableHead>Applicants</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {jobs.map((job) => (
                            <TableRow key={job.id}>
                                <TableCell className="font-medium">{job.company}</TableCell>
                                <TableCell>{job.role}</TableCell>
                                <TableCell>{job.package}</TableCell>
                                <TableCell>{job.applicants}</TableCell>
                                <TableCell>
                                    <Badge variant={job.status === "Active" ? "default" : "secondary"}>
                                        {job.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
