"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Building2, GraduationCap, ShieldCheck, ArrowRight, Sparkles, Zap, Users, TrendingUp, CheckCircle, Globe, Award } from "lucide-react"
import { motion } from "framer-motion"

const features = [
  {
    icon: GraduationCap,
    title: "Student Portal",
    description: "Build an AI-powered profile, track application statuses in real-time, and get smart job matches.",
    gradient: "from-blue-500 to-cyan-500",
    glow: "shadow-blue-500/20"
  },
  {
    icon: Building2,
    title: "For Recruiters",
    description: "Post detailed job descriptions, seamlessly manage candidates, and streamline your hiring pipeline.",
    gradient: "from-purple-500 to-pink-500",
    glow: "shadow-purple-500/20"
  },
  {
    icon: ShieldCheck,
    title: "Admin Control",
    description: "Monitor college-wide placement statistics, manage database records, and oversee the entire process.",
    gradient: "from-emerald-500 to-teal-500",
    glow: "shadow-emerald-500/20"
  }
]

const stats = [
  { value: "400+", label: "Top Companies", icon: Building2 },
  { value: "15,000+", label: "Students Placed", icon: Users },
  { value: "₹45 LPA", label: "Highest Package", icon: TrendingUp },
  { value: "98%", label: "Placement Rate", icon: Award },
]

const steps = [
  { step: "01", title: "Create Profile", desc: "Upload your resume and let our AI instantly build your profile." },
  { step: "02", title: "Discover Matches", desc: "Get actively matched to jobs based on your exact skill set." },
  { step: "03", title: "Get Hired", desc: "Track interviews, accept offers, and launch your career." },
]

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0a] text-zinc-100 selection:bg-primary/30 relative overflow-hidden">
      
      {/* Background Deep Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900/40 via-[#0a0a0a] to-[#0a0a0a] -z-10" />
      
      {/* Subtle Noise Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none z-0" />

      {/* Glassy Navbar */}
      <header className="sticky top-0 z-50 px-6 lg:px-10 h-16 flex items-center border-b border-white/5 bg-black/40 backdrop-blur-xl">
        <Link className="flex items-center justify-center group" href="/">
          <div className="p-1.5 rounded-lg bg-gradient-to-br from-white/10 to-transparent border border-white/10 group-hover:border-white/20 transition-colors">
            <GraduationCap className="h-5 w-5 text-zinc-100 transition-transform group-hover:scale-110" />
          </div>
          <span className="ml-3 font-bold text-xl tracking-tight text-white drop-shadow-md">
            Placify
          </span>
        </Link>
        <nav className="ml-auto flex items-center gap-6 sm:gap-8">
          <Link className="text-sm font-medium text-zinc-400 hover:text-white transition-colors" href="#features">
            Features
          </Link>
          <Link className="text-sm font-medium text-zinc-400 hover:text-white transition-colors" href="#how-it-works">
            How it Works
          </Link>
          <div className="h-4 w-px bg-white/10 hidden sm:block" />
          <Link href="/login">
            <Button variant="ghost" className="hidden sm:inline-flex text-zinc-300 hover:text-white hover:bg-white/5 h-9">
              Sign In
            </Button>
          </Link>
          <Link href="/login">
            <Button className="h-9 bg-white text-black hover:bg-zinc-200 transition-all shadow-[0_0_20px_-5px_rgba(255,255,255,0.3)]">
              Get Started
            </Button>
          </Link>
        </nav>
      </header>

      <main className="flex-1 relative z-10">
        {/* HERO SECTION */}
        <section className="relative w-full pt-20 pb-16 md:pt-32 md:pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
          <div className="container px-4 md:px-6 relative mx-auto">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
              
              <motion.div
                className="flex flex-col space-y-8"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.div
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs font-medium bg-white/5 backdrop-blur-md w-fit shadow-[0_0_20px_-5px_rgba(255,255,255,0.1)]"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Sparkles className="h-3.5 w-3.5 text-blue-400" />
                  <span className="text-zinc-300">Powered by AI Matching</span>
                </motion.div>

                <div className="space-y-4">
                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter leading-[1.1]">
                    <span className="text-white drop-shadow-sm">Streamline Your</span><br />
                    <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent filter drop-shadow-[0_0_30px_rgba(56,189,248,0.3)]">
                      Placement Process
                    </span>
                  </h1>
                  <p className="max-w-[600px] text-zinc-400 text-lg md:text-xl leading-relaxed">
                    A premium, intelligent platform connecting students, recruiters, and administrators to make campus hiring seamless and transparent.
                  </p>
                </div>

                <motion.div
                  className="flex flex-col sm:flex-row gap-4 pt-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Link href="/login">
                    <Button size="lg" className="w-full sm:w-auto h-12 px-8 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white border-0 shadow-[0_0_30px_-5px_rgba(56,189,248,0.4)] hover:shadow-[0_0_40px_-5px_rgba(56,189,248,0.6)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] font-semibold text-base">
                      Start Your Journey <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="#features">
                    <Button variant="outline" size="lg" className="w-full sm:w-auto h-12 px-8 bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-white transition-all backdrop-blur-md font-medium text-base">
                      Explore Features
                    </Button>
                  </Link>
                </motion.div>
              </motion.div>

              {/* Mock Dashboard Preview */}
              <motion.div
                className="relative mx-auto w-full max-w-[600px] lg:max-w-none perspective-1000 hidden md:block"
                initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
                animate={{ opacity: 1, scale: 1, rotateY: -5 }}
                transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                whileHover={{ rotateY: 0, scale: 1.02 }}
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-emerald-500 rounded-2xl blur-2xl opacity-20" />
                <div className="relative rounded-2xl border border-white/10 bg-[#0f0f11]/90 backdrop-blur-2xl overflow-hidden shadow-2xl">
                  {/* Mock Window Header */}
                  <div className="h-10 border-b border-white/5 bg-white/5 flex items-center px-4 space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <div className="flex-1 text-center text-xs text-zinc-500 font-medium font-mono">dashboard / jobs</div>
                  </div>
                  {/* Mock Data */}
                  <div className="p-6 grid gap-4">
                    <div className="flex justify-between items-center mb-2">
                      <div className="h-6 w-32 bg-white/10 rounded-md" />
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500" />
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="h-24 bg-white/[0.03] border border-white/5 rounded-xl p-4 flex flex-col justify-between">
                            <div className="h-4 w-16 bg-emerald-500/20 rounded" />
                            <div className="h-8 w-24 bg-white/20 rounded" />
                        </div>
                        <div className="h-24 bg-white/[0.03] border border-white/5 rounded-xl p-4 flex flex-col justify-between">
                            <div className="h-4 w-16 bg-blue-500/20 rounded" />
                            <div className="h-8 w-20 bg-white/20 rounded" />
                        </div>
                    </div>
                    <div className="space-y-3">
                        <div className="h-16 w-full bg-white/[0.02] border border-white/5 rounded-lg flex items-center px-4 justify-between">
                            <div className="flex space-x-3 items-center">
                                <div className="h-10 w-10 bg-white/10 rounded-md" />
                                <div className="space-y-2"><div className="h-3 w-24 bg-white/20 rounded" /><div className="h-2 w-16 bg-white/10 rounded" /></div>
                            </div>
                            <div className="h-6 w-16 bg-cyan-500/20 border border-cyan-500/30 rounded-full" />
                        </div>
                        <div className="h-16 w-full bg-white/[0.02] border border-white/5 rounded-lg flex items-center px-4 justify-between">
                            <div className="flex space-x-3 items-center">
                                <div className="h-10 w-10 bg-white/10 rounded-md" />
                                <div className="space-y-2"><div className="h-3 w-32 bg-white/20 rounded" /><div className="h-2 w-20 bg-white/10 rounded" /></div>
                            </div>
                            <div className="h-6 w-16 bg-purple-500/20 border border-purple-500/30 rounded-full" />
                        </div>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* STATS SECTION */}
        <section className="border-y border-white/5 bg-white/[0.02] py-12 backdrop-blur-sm">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, i) => (
                        <motion.div 
                            key={i} 
                            className="flex flex-col items-center justify-center text-center space-y-2"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <stat.icon className="h-6 w-6 text-zinc-500 mb-2" />
                            <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-br from-white to-zinc-400 bg-clip-text text-transparent">{stat.value}</h3>
                            <p className="text-sm font-medium text-zinc-500">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>

        {/* FEATURES SECTION */}
        <section id="features" className="w-full py-20 md:py-32 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16 space-y-4">
                <h2 className="text-3xl md:text-5xl font-bold track-tight text-white">Platform Features</h2>
                <p className="text-zinc-400 max-w-[600px] mx-auto text-lg">Custom-built portals tailored to every role in the placement ecosystem.</p>
            </div>
            <motion.div
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ staggerChildren: 0.2 }}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="group relative"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500 blur-xl`} />
                  <div className="relative flex flex-col items-start space-y-4 p-8 rounded-2xl border border-white/5 bg-black/40 backdrop-blur-md transition-all duration-300 hover:bg-white/[0.03] hover:border-white/10 h-full">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${feature.gradient} bg-opacity-10 border border-white/10 shadow-lg ${feature.glow}`}>
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white tracking-wide">{feature.title}</h3>
                    <p className="text-zinc-400 leading-relaxed text-sm">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* HOW IT WORKS SECTION */}
        <section id="how-it-works" className="w-full py-20 md:py-32 border-t border-white/5 bg-black/20 relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row gap-16 items-center">
                    <div className="flex-1 space-y-8">
                        <div className="space-y-4">
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">Your Shortcut to <br/><span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Success.</span></h2>
                            <p className="text-zinc-400 text-lg">We've eliminated the friction from campus placements. Focus on your skills while our AI handles the matching.</p>
                        </div>
                        <div className="space-y-6">
                            {steps.map((step, i) => (
                                <motion.div 
                                    key={i} 
                                    className="flex gap-4 group"
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.2 }}
                                >
                                    <div className="flex flex-col items-center">
                                        <div className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center font-bold text-zinc-300 group-hover:text-white group-hover:bg-white/10 transition-colors shadow-lg">
                                            {step.step}
                                        </div>
                                        {i !== steps.length - 1 && <div className="w-px h-12 bg-white/10 my-2" />}
                                    </div>
                                    <div className="pt-2">
                                        <h4 className="text-xl font-bold text-white mb-1">{step.title}</h4>
                                        <p className="text-zinc-500 text-sm leading-relaxed">{step.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                    
                    <div className="flex-1 w-full relative">
                        <div className="absolute inset-0 bg-emerald-500/10 blur-[100px] rounded-full" />
                        <div className="relative rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl p-8 shadow-2xl">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="h-14 w-14 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                                    <CheckCircle className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <div className="text-sm text-zinc-400 font-medium">Application Status</div>
                                    <div className="text-xl font-bold text-white">Shortlisted for Google</div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                    <motion.div 
                                        className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400" 
                                        initial={{ width: "0%" }}
                                        whileInView={{ width: "75%" }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                                    />
                                </div>
                                <div className="flex justify-between text-xs font-medium text-zinc-500">
                                    <span>Applied</span>
                                    <span className="text-emerald-400">Interview Stage</span>
                                    <span>Hired</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-900/10 pointer-events-none" />
            <div className="container mx-auto px-4 md:px-6 relative text-center">
                <motion.div 
                    className="max-w-3xl mx-auto space-y-8"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white">Ready to elevate your career?</h2>
                    <p className="text-xl text-zinc-400">Join thousands of students who have securely landed their dream jobs using Placify's intelligent platform.</p>
                    <Link href="/login" className="inline-block mt-4">
                        <Button size="lg" className="h-14 px-10 rounded-full bg-white text-black hover:bg-zinc-200 transition-all font-bold text-lg hover:scale-105 active:scale-95 shadow-[0_0_30px_-5px_rgba(255,255,255,0.3)]">
                            Get Started Now
                        </Button>
                    </Link>
                </motion.div>
            </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/5 bg-black py-8 relative z-10 w-full">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-zinc-500" />
                <span className="font-bold text-lg text-zinc-400 drop-shadow-md">Placify</span>
            </div>
            <p className="text-sm text-zinc-600 font-medium">
                © {new Date().getFullYear()} Placify. Crafted by Souvik and Gautham.
            </p>
            <div className="flex gap-6">
                <Link className="text-sm text-zinc-500 hover:text-white transition-colors" href="#">Terms</Link>
                <Link className="text-sm text-zinc-500 hover:text-white transition-colors" href="#">Privacy</Link>
                <Link className="text-sm text-zinc-500 hover:text-white transition-colors" href="#">Contact</Link>
            </div>
        </div>
      </footer>
    </div>
  )
}
