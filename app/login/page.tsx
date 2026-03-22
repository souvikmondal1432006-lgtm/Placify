"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Building2, GraduationCap, ShieldCheck, ArrowLeft, Loader2, Sparkles } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export default function LoginPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [activeTab, setActiveTab] = useState("student")
    const [isRegisterMode, setIsRegisterMode] = useState(false)
    const [errorMsg, setErrorMsg] = useState("")

    const handleAuth = async (e: React.FormEvent, role: string) => {
        e.preventDefault()
        setLoading(true)
        setErrorMsg("")

        const form = e.target as HTMLFormElement
        const email = form.email.value
        const password = form.password.value
        const name = isRegisterMode ? form.fullName.value : null

        const endpoint = isRegisterMode ? "/api/auth/register" : "/api/auth/login"
        const payload = isRegisterMode ? { name, email, password, role } : { email, password }

        try {
            const res = await fetch(endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            })
            
            const data = await res.json()
            
            if (!res.ok) {
                setErrorMsg(data.error || "Login failed")
                setLoading(false)
                return
            }

            // Core requirement: Store user locally
            localStorage.setItem("user", JSON.stringify(data))
            
            // Redirect based on MySQL returned role
            if (data.role === "admin") router.push("/dashboard/admin")
            else if (data.role === "student") router.push("/dashboard/student")
            else if (data.role === "recruiter") router.push("/dashboard/recruiter")
            else router.push("/dashboard")
        } catch (error) {
            setErrorMsg("An unexpected error occurred.")
            setLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] relative overflow-hidden selection:bg-primary/30">
            {/* Minimal Premium Background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900/40 via-[#0a0a0a] to-[#0a0a0a]" />
            <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            
            {/* Top Left Navigation */}
            <motion.div 
                className="absolute top-6 left-6 z-50"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
            >
                <Link href="/">
                    <Button variant="ghost" className="text-zinc-400 hover:text-white hover:bg-white/5 transition-all flex items-center gap-2 px-3">
                        <ArrowLeft className="h-4 w-4" />
                        <span className="hidden sm:inline">Back to Home</span>
                    </Button>
                </Link>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-md p-4 relative z-10"
            >
                <Card className="w-full border border-white/5 bg-black/40 backdrop-blur-2xl shadow-[0_0_50px_-12px_rgba(255,255,255,0.05)] rounded-2xl relative overflow-hidden group">
                    {/* Subtle Glow Effect on Card */}
                    <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none" />
                    
                    <CardHeader className="space-y-2 text-center relative z-10 pt-8 pb-6">
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                        >
                            <Link href="/" className="inline-block transition-transform hover:scale-105 active:scale-95 duration-200">
                                <CardTitle className="text-3xl font-extrabold tracking-tight bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent inline-flex items-center gap-2">
                                    Placify <Sparkles className="h-5 w-5 text-zinc-500" />
                                </CardTitle>
                            </Link>
                            <CardDescription className="text-zinc-500 mt-2 font-medium">Secure access to your dashboard</CardDescription>
                        </motion.div>
                    </CardHeader>
                    
                    <CardContent className="relative z-10 pb-8">
                        <Tabs defaultValue="student" className="w-full" onValueChange={setActiveTab}>
                            <TabsList className="grid w-full grid-cols-3 mb-8 bg-white/5 border border-white/5 rounded-xl p-1 h-12">
                                <TabsTrigger value="student" className="rounded-lg data-[state=active]:bg-zinc-800 data-[state=active]:text-white data-[state=active]:shadow-xl transition-all font-medium text-zinc-400 hover:text-zinc-200">
                                    Student
                                </TabsTrigger>
                                <TabsTrigger value="recruiter" className="rounded-lg data-[state=active]:bg-zinc-800 data-[state=active]:text-white data-[state=active]:shadow-xl transition-all font-medium text-zinc-400 hover:text-zinc-200">
                                    Recruiter
                                </TabsTrigger>
                                <TabsTrigger value="admin" className="rounded-lg data-[state=active]:bg-zinc-800 data-[state=active]:text-white data-[state=active]:shadow-xl transition-all font-medium text-zinc-400 hover:text-zinc-200">
                                    Admin
                                </TabsTrigger>
                            </TabsList>

                            {/* Forms mapping to avoid repetition */}
                            {[
                                { id: "student", icon: GraduationCap, title: "Student Portal", desc: "Apply for drives and track applications", emailDefault: "rahul@student.edu", color: "from-blue-500/20 to-cyan-500/20", iconColor: "text-blue-400" },
                                { id: "recruiter", icon: Building2, title: "Recruiter Portal", desc: "Post jobs & manage incoming applicants", emailDefault: "hr@google.com", color: "from-purple-500/20 to-pink-500/20", iconColor: "text-purple-400" },
                                { id: "admin", icon: ShieldCheck, title: "Admin Portal", desc: "System-wide placement management", emailDefault: "admin@college.edu", color: "from-emerald-500/20 to-teal-500/20", iconColor: "text-emerald-400" },
                            ].map((roleCfg) => (
                                <TabsContent key={roleCfg.id} value={roleCfg.id} className="mt-0 outline-none">
                                    <AnimatePresence mode="popLayout">
                                        {activeTab === roleCfg.id && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                                                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                                                transition={{ duration: 0.3 }}
                                                className="space-y-5"
                                            >
                                                <div className="flex flex-col items-center justify-center space-y-3 pb-2">
                                                    <div className={`rounded-xl bg-gradient-to-br ${roleCfg.color} p-3 border border-white/5 shadow-inner`}>
                                                        <roleCfg.icon className={`h-6 w-6 ${roleCfg.iconColor}`} />
                                                    </div>
                                                    <div className="text-center">
                                                        <h3 className="text-sm font-semibold text-zinc-200">{roleCfg.title}</h3>
                                                        <p className="text-xs text-zinc-500 mt-1">{roleCfg.desc}</p>
                                                    </div>
                                                </div>
                                                
                                                {errorMsg && (
                                                    <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-sm p-3 rounded-xl text-center font-medium">
                                                        {errorMsg}
                                                    </div>
                                                )}

                                                <form className="space-y-4" onSubmit={(e) => handleAuth(e, roleCfg.id)}>
                                                    {isRegisterMode && (
                                                        <div className="space-y-2">
                                                            <Label htmlFor="fullName" className="text-zinc-400 text-xs uppercase tracking-wider font-semibold">Full Name</Label>
                                                            <Input 
                                                                id="fullName" 
                                                                name="fullName"
                                                                placeholder="John Doe" 
                                                                className="bg-black/50 border-white/10 text-white placeholder:text-zinc-600 focus-visible:ring-1 focus-visible:ring-zinc-500 focus-visible:border-zinc-500 h-11 rounded-xl transition-all" 
                                                                required={isRegisterMode}
                                                            />
                                                        </div>
                                                    )}
                                                    <div className="space-y-2">
                                                        <Label htmlFor="email" className="text-zinc-400 text-xs uppercase tracking-wider font-semibold">Email Address</Label>
                                                        <Input 
                                                            id="email" 
                                                            name="email"
                                                            placeholder={roleCfg.emailDefault} 
                                                            defaultValue={roleCfg.emailDefault} 
                                                            className="bg-black/50 border-white/10 text-white placeholder:text-zinc-600 focus-visible:ring-1 focus-visible:ring-zinc-500 focus-visible:border-zinc-500 h-11 rounded-xl transition-all" 
                                                        />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <div className="flex items-center justify-between">
                                                            <Label htmlFor="password" className="text-zinc-400 text-xs uppercase tracking-wider font-semibold">Password</Label>
                                                            <span className="text-xs text-zinc-600 hover:text-zinc-400 cursor-pointer transition-colors">Forgot?</span>
                                                        </div>
                                                        <Input 
                                                            id="password" 
                                                            name="password"
                                                            type="password" 
                                                            defaultValue="password123" 
                                                            className="bg-black/50 border-white/10 text-white placeholder:text-zinc-600 focus-visible:ring-1 focus-visible:ring-zinc-500 focus-visible:border-zinc-500 h-11 rounded-xl transition-all" 
                                                        />
                                                    </div>
                                                    <Button
                                                        type="submit"
                                                        className="w-full bg-white text-black hover:bg-zinc-200 h-11 rounded-xl font-medium transition-all active:scale-[0.98] mt-2 relative overflow-hidden group/btn"
                                                        disabled={loading}
                                                    >
                                                        {loading ? (
                                                            <Loader2 className="h-5 w-5 animate-spin text-zinc-600" />
                                                        ) : (
                                                            <span className="flex items-center gap-2">
                                                                {isRegisterMode ? "Create Account" : "Continue to Dashboard"} <ArrowLeft className="h-4 w-4 rotate-180 opacity-50 group-hover/btn:opacity-100 group-hover/btn:translate-x-1 transition-all" />
                                                            </span>
                                                        )}
                                                    </Button>
                                                </form>
                                                
                                                <div className="text-center pt-2">
                                                    <button 
                                                        type="button" 
                                                        onClick={() => { setIsRegisterMode(!isRegisterMode); setErrorMsg("") }}
                                                        className="text-xs text-zinc-500 hover:text-white transition-colors"
                                                    >
                                                        {isRegisterMode ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}
                                                    </button>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </TabsContent>
                            ))}
                        </Tabs>
                    </CardContent>
                    
                    <CardFooter className="flex flex-col items-center border-t border-white/5 bg-white/[0.02] py-4">
                        <p className="text-xs text-zinc-500">
                            Not a current student? <Link href="/" className="text-zinc-300 hover:text-white underline underline-offset-4 font-medium transition-colors">Return Home</Link>
                        </p>
                    </CardFooter>
                </Card>
                
                <p className="text-center text-xs text-zinc-600 mt-6 font-mono selection:bg-zinc-800">
                    &copy; {new Date().getFullYear()} Placify. Crafted by Souvik and Gautham.
                </p>
            </motion.div>
        </div>
    )
}
