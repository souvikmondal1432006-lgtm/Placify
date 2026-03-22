const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
    console.log('Seeding Phase 1 Database...')

    // Hash common password
    const passwordHash = await bcrypt.hash('password123', 10)

    // Clear existing data thoroughly
    await prisma.application.deleteMany()
    await prisma.project.deleteMany()
    await prisma.job.deleteMany()
    await prisma.student.deleteMany()
    await prisma.user.deleteMany()
    await prisma.company.deleteMany()
    await prisma.admin.deleteMany()

    // 1. Create Companies
    const google = await prisma.company.create({
        data: {
            name: 'Google',
            role: 'Software Engineering',
            package: 24.0,
            eligibilityCgpa: 8.5,
            driveDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
        },
    })

    const microsoft = await prisma.company.create({
        data: {
            name: 'Microsoft',
            role: 'Cloud Engineering',
            package: 45.0,
            eligibilityCgpa: 8.0,
            driveDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
        },
    })

    const zomato = await prisma.company.create({
        data: {
            name: 'Zomato',
            role: 'Product Design',
            package: 18.0,
            eligibilityCgpa: 7.5,
            driveDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
    })

    // 2. Create Auth Users
    const adminUser = await prisma.user.create({
        data: {
            name: "Rahul Admin",
            email: "admin@college.edu",
            password: passwordHash,
            role: "admin",
            imageUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin"
        }
    })

    const hrUser = await prisma.user.create({
        data: {
            name: "Sundar Pichai",
            email: "hr@company.com", // Keeping simple test email but styling as Google HR
            password: passwordHash,
            role: "recruiter",
            companyId: google.id, // Linked!
            imageUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sundar"
        }
    })

    const studentUser = await prisma.user.create({
        data: {
            name: "Rahul Sharma",
            email: "rahul@student.edu",
            password: passwordHash,
            role: "student",
            imageUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul"
        }
    })

    // Create Legacy Admin Just in case
    await prisma.admin.create({
        data: {
            email: 'admin@college.edu',
            password: passwordHash,
        },
    })

    // 3. Create Jobs
    console.log("Generating 10 realistically modeled jobs...")
    
    const job1 = await prisma.job.create({ data: { companyId: google.id, title: "Frontend Engineer", description: "Work on cutting edge React and Next.js applications.", salary: "24 LPA", skillsRequired: "React, Next.js, TypeScript, Tailwind CSS, JavaScript", deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000) } })
    const job2 = await prisma.job.create({ data: { companyId: microsoft.id, title: "Backend Engineer", description: "Building resilient distributed systems in Go and Azure.", salary: "45 LPA", skillsRequired: "Go, Python, Docker, Kubernetes, SQL", deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000) } })
    const job3 = await prisma.job.create({ data: { companyId: zomato.id, title: "Product Designer", description: "Create amazing user experiences in Figma.", salary: "18 LPA", skillsRequired: "Figma, UI/UX, Design Systems, Adobe CC", deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) } })
    await prisma.job.create({ data: { companyId: google.id, title: "Full Stack Developer", description: "Handle both frontend and backend for our core product.", salary: "30 LPA", skillsRequired: "React, Node.js, Express, MongoDB, TypeScript", deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000) } })
    await prisma.job.create({ data: { companyId: microsoft.id, title: "Data Scientist", description: "Analyze massive datasets to improve our ML models.", salary: "35 LPA", skillsRequired: "Python, Machine Learning, Data Analysis, SQL", deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) } })
    await prisma.job.create({ data: { companyId: zomato.id, title: "DevOps Engineer", description: "Manage our cloud infrastructure and deployment pipelines.", salary: "28 LPA", skillsRequired: "AWS, Docker, Kubernetes, CI/CD, Git", deadline: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000) } })
    await prisma.job.create({ data: { companyId: google.id, title: "Mobile App Developer", description: "Build our flagship application in React Native.", salary: "22 LPA", skillsRequired: "React Native, Mobile Development, JavaScript", deadline: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000) } })
    await prisma.job.create({ data: { companyId: microsoft.id, title: "QA Automation Engineer", description: "Write automated test suites for our web platform.", salary: "16 LPA", skillsRequired: "Selenium, Python, Java, Testing", deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) } })
    await prisma.job.create({ data: { companyId: zomato.id, title: "Cloud Architect", description: "Design our next-gen cloud native systems.", salary: "50 LPA", skillsRequired: "AWS, Azure, System Design, Kubernetes", deadline: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000) } })
    await prisma.job.create({ data: { companyId: google.id, title: "UI/UX Researcher", description: "Conduct user interviews and improve user flows.", salary: "15 LPA", skillsRequired: "UI/UX, Figma, User Research, Communication", deadline: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000) } })


    // 4. Create Students Models (Linked manually by matching email)
    const student1 = await prisma.student.create({
        data: {
            name: studentUser.name,
            email: studentUser.email,
            registerNumber: 'RA2111003010456',
            collegeName: 'National Institute of Technology',
            branch: 'Computer Science',
            semester: 7,
            passingYear: 2025,
            phone: '+91 98765 43210',
            cgpa: 9.2,
            skills: 'React, Next.js, Node.js, Python',
            placementStatus: 'Not Placed',
            projects: {
                create: [
                    { title: "Placify", description: "A scalable automated placement management platform built with Next.js 14.", link: "https://github.com" },
                    { title: "Smart Chatbot", description: "An AI integration using Gemini API.", link: "https://github.com" }
                ]
            }
        },
    })

    const student2 = await prisma.student.create({
        data: {
            name: 'Priya Singh',
            email: 'priya@student.edu',
            registerNumber: 'RA2111003010789',
            branch: 'Electronics',
            cgpa: 8.8,
            skills: 'C++, Java, SQL, FPGA',
            placementStatus: 'Placed',
        },
    })

    // 5. Create Applications
    console.log("Seeding Applications...")
    await prisma.application.create({
        data: {
            studentId: student1.id,
            jobId: job1.id,
            status: 'Selected',
        },
    })
    await prisma.application.create({
        data: {
            studentId: student1.id,
            jobId: job2.id,
            status: 'Pending',
        },
    })
    await prisma.application.create({
        data: {
            studentId: student2.id,
            jobId: job1.id,
            status: 'Shortlisted',
        },
    })

    console.log('Database successfully 10x Seeded!')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
