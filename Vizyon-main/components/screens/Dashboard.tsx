"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Sidebar } from "@/components/sidebar"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Bell,
  BrainCircuit,
  ChevronRight,
  Clock,
  FileText,
  Sparkles,
  TrendingUp,
  GraduationCap,
  Calendar,
  Award,
  CheckCircle2,
  AlertCircle,
  Plus,
  Compass,
  ArrowRight,
  BookOpen,
} from "lucide-react"
import { NavigateFunction } from "@/lib/types"
import { apiGet } from "@/lib/api"
import { FindMyFitModal } from "@/components/ui/FindMyFitModal"
import { AddUniversityModal } from "@/components/ui/AddUniversityModal"

interface RecommendedUni {
  id?: string
  name?: string
  location?: string
  image_url?: string
  match?: string
  programs?: string[]
}

export default function StudentDashboardPage({ onNavigate }: { onNavigate: NavigateFunction }) {
  const [profileName, setProfileName] = useState("Alex Johnson")
  const [readinessScore, setReadinessScore] = useState(78)
  const [recommendedUnis, setRecommendedUnis] = useState<RecommendedUni[]>([])
  const [loading, setLoading] = useState(true)

  // Modals state
  const [isFindFitOpen, setIsFindFitOpen] = useState(false)
  const [isAddManualOpen, setIsAddManualOpen] = useState(false)

  useEffect(() => {
    // Fetch profile data if available
    apiGet("/profile")
      .then((res) => {
        if (res?.data?.full_name) {
          setProfileName(res.data.full_name)
        }
      })
      .catch(() => {
        // Fallback gracefully
      })

    // Fetch university recommendations
    apiGet("/universities")
      .then((res) => {
        const list = (res.data ?? []).slice(0, 4)
        if (list.length > 0) {
          setRecommendedUnis(list)
        } else {
          setRecommendedUnis(defaultRecommendations)
        }
      })
      .catch(() => {
        setRecommendedUnis(defaultRecommendations)
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="flex min-h-screen bg-[#f7f9fb]">
      <Sidebar currentScreen="dashboard" onNavigate={onNavigate} />

      {/* Main Content */}
      <main className="flex-1 ml-64 p-10 max-w-7xl mx-auto w-full space-y-10">
        {/* Welcome Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Student Portal</span>
              <span className="text-slate-300">•</span>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                Active Application Cycle 2024–25
              </span>
            </div>
            <h2 className="text-4xl font-black text-[#001e40] tracking-tight">
              Welcome back, {profileName.split(" ")[0]}! 👋
            </h2>
            <p className="text-slate-500 mt-1 font-medium text-sm">
              Let&apos;s continue your journey toward finding the right university in Turkey.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="outline" className="h-12 w-12 rounded-2xl border-slate-200 bg-white shadow-sm relative">
              <Bell size={20} className="text-slate-600" />
              <span className="absolute top-3 right-3 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
            </Button>
            <div
              onClick={() => onNavigate("profile")}
              className="flex items-center gap-3.5 bg-white/80 backdrop-blur-md p-2 pr-4 rounded-2xl border border-slate-100 shadow-sm cursor-pointer hover:border-slate-200 transition-colors"
            >
              <Avatar className="w-10 h-10 border-2 border-white shadow-sm">
                <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop" />
                <AvatarFallback>AJ</AvatarFallback>
              </Avatar>
              <div className="hidden md:block">
                <p className="text-xs font-black text-[#001e40]">{profileName}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Verified Applicant</p>
              </div>
            </div>
          </div>
        </header>

        {/* SECTION 1: "WHAT SHOULD I DO NEXT?" QUICK ACTIONS & ACTION PLAN */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Compass size={14} className="text-[#006875]" /> What Should I Do Next?
            </h3>
            <span className="text-xs font-bold text-blue-600">3 Priority Tasks Recommended</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Action 1: Find My Fit */}
            <motion.div
              whileHover={{ y: -4 }}
              onClick={() => setIsFindFitOpen(true)}
              className="p-5 bg-gradient-to-br from-[#001e40] to-[#003366] text-white rounded-[28px] shadow-lg cursor-pointer flex flex-col justify-between space-y-4 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#00e3fd]/10 blur-[40px] rounded-full pointer-events-none" />
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-2xl bg-[#00e3fd]/20 border border-[#00e3fd]/40 flex items-center justify-center text-[#00e3fd]">
                  <Sparkles size={20} />
                </div>
                <Badge className="bg-[#00e3fd] text-[#001f24] font-black text-[9px] uppercase tracking-wider">Recommended</Badge>
              </div>
              <div>
                <h4 className="font-black text-white text-base">Find My Fit</h4>
                <p className="text-xs text-white/70 mt-0.5">Run AI recommendation engine for your profile.</p>
              </div>
              <div className="flex items-center text-xs font-bold text-[#00e3fd] gap-1 group-hover:translate-x-1 transition-transform">
                Start Discovery <ArrowRight size={14} />
              </div>
            </motion.div>

            {/* Action 2: Explore Universities */}
            <motion.div
              whileHover={{ y: -4 }}
              onClick={() => onNavigate("universities")}
              className="p-5 bg-white rounded-[28px] border border-slate-100/90 shadow-sm cursor-pointer flex flex-col justify-between space-y-4 group hover:shadow-md transition-all"
            >
              <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <GraduationCap size={20} />
              </div>
              <div>
                <h4 className="font-black text-[#001e40] text-base">Explore Universities</h4>
                <p className="text-xs text-slate-500 mt-0.5">Browse 100+ Turkish public & private universities.</p>
              </div>
              <div className="flex items-center text-xs font-bold text-[#001e40] gap-1 group-hover:translate-x-1 transition-transform">
                View Listing <ArrowRight size={14} />
              </div>
            </motion.div>

            {/* Action 3: View Scholarships */}
            <motion.div
              whileHover={{ y: -4 }}
              onClick={() => onNavigate("scholarships")}
              className="p-5 bg-white rounded-[28px] border border-slate-100/90 shadow-sm cursor-pointer flex flex-col justify-between space-y-4 group hover:shadow-md transition-all"
            >
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Award size={20} />
              </div>
              <div>
                <h4 className="font-black text-[#001e40] text-base">View Scholarships</h4>
                <p className="text-xs text-slate-500 mt-0.5">Filter full & partial tuition funding opportunities.</p>
              </div>
              <div className="flex items-center text-xs font-bold text-[#001e40] gap-1 group-hover:translate-x-1 transition-transform">
                Check Grants <ArrowRight size={14} />
              </div>
            </motion.div>

            {/* Action 4: Continue Planner */}
            <motion.div
              whileHover={{ y: -4 }}
              onClick={() => onNavigate("planner")}
              className="p-5 bg-white rounded-[28px] border border-slate-100/90 shadow-sm cursor-pointer flex flex-col justify-between space-y-4 group hover:shadow-md transition-all"
            >
              <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <Calendar size={20} />
              </div>
              <div>
                <h4 className="font-black text-[#001e40] text-base">Continue Planner</h4>
                <p className="text-xs text-slate-500 mt-0.5">Manage tasks, deadlines & document checklists.</p>
              </div>
              <div className="flex items-center text-xs font-bold text-[#001e40] gap-1 group-hover:translate-x-1 transition-transform">
                Open Planner <ArrowRight size={14} />
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2: ADMISSION READINESS & METRICS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column (8 cols): Banner & Recommendations */}
          <div className="lg:col-span-8 space-y-8">
            {/* Primary Status Banner */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-[#001e40] via-[#002b59] to-[#001e40] p-8 md:p-10 rounded-[36px] text-white relative overflow-hidden shadow-2xl"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-400/10 blur-[100px] rounded-full -mr-20 -mt-20 pointer-events-none" />

              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="space-y-5 flex-1">
                  <Badge className="bg-[#00e3fd]/20 text-[#00e3fd] border-none font-black px-3.5 py-1 rounded-full flex items-center gap-2 w-fit text-xs">
                    <Sparkles size={14} />
                    AI ADMISSION READINESS ENGINE
                  </Badge>
                  <h3 className="text-3xl font-black leading-tight tracking-tight">
                    Your admission readiness is at <span className="text-[#00e3fd]">{readinessScore}%</span>.
                  </h3>
                  <p className="text-white/70 font-medium text-sm leading-relaxed max-w-lg">
                    You are in the top 20% of applicants for Engineering programs in Istanbul. Complete your language verification to unlock priority consideration at Koç & Sabancı.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Button
                      onClick={() => setIsFindFitOpen(true)}
                      className="bg-[#00e3fd] hover:bg-[#00daf3] text-[#001f24] font-black rounded-2xl h-12 px-6 shadow-xl text-xs"
                    >
                      Run Matching Engine
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => onNavigate("profile")}
                      className="border-white/30 hover:bg-white/10 text-white font-bold rounded-2xl h-12 px-6 backdrop-blur-sm text-xs"
                    >
                      Update Profile Scores
                    </Button>
                  </div>
                </div>

                {/* Gauge Circle */}
                <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="72" cy="72" r="60" stroke="rgba(255,255,255,0.08)" strokeWidth="10" fill="transparent" />
                    <motion.circle
                      initial={{ strokeDashoffset: 377 }}
                      animate={{ strokeDashoffset: 377 - (377 * (readinessScore / 100)) }}
                      transition={{ duration: 1.8, ease: "easeOut" }}
                      cx="72"
                      cy="72"
                      r="60"
                      stroke="#00e3fd"
                      strokeWidth="10"
                      strokeDasharray="377"
                      fill="transparent"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-3xl font-black text-white">{readinessScore}%</span>
                    <span className="text-[9px] font-black text-white/50 uppercase tracking-widest">Ready</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Recommended Universities Section */}
            <div className="bg-white p-8 rounded-[36px] border border-slate-100/90 shadow-sm space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-black text-[#001e40] tracking-tight">Top Universities for You</h3>
                  <p className="text-xs text-slate-400 font-medium">Curated based on your target degree & preferences.</p>
                </div>
                <Button
                  variant="ghost"
                  onClick={() => onNavigate("universities")}
                  className="text-[#001e40] font-black text-xs group hover:bg-slate-50 rounded-xl"
                >
                  See All Listings <ChevronRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>

              {/* Grid of Mini Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {recommendedUnis.map((uni, idx) => (
                  <div
                    key={uni.id || idx}
                    onClick={() => onNavigate("university-detail", { id: uni.id })}
                    className="group bg-slate-50/60 hover:bg-white rounded-[28px] border border-slate-100 hover:border-blue-100 hover:shadow-xl transition-all duration-300 p-4 cursor-pointer flex flex-col justify-between"
                  >
                    <div className="h-32 rounded-2xl overflow-hidden mb-3 relative bg-slate-200">
                      <img
                        src={uni.image_url || defaultRecommendations[idx % 2].image_url}
                        alt={uni.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          ;(e.target as HTMLImageElement).src = defaultRecommendations[idx % 2].image_url
                        }}
                      />
                      <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[10px] font-black text-[#001e40] shadow-sm">
                        {uni.match || "90%"} MATCH
                      </div>
                    </div>
                    <div>
                      <h4 className="font-black text-[#001e40] text-sm group-hover:text-blue-600 transition-colors px-1">
                        {uni.name}
                      </h4>
                      <p className="text-xs text-slate-400 font-medium px-1 mb-3">{uni.location || "Istanbul, Turkey"}</p>
                      <div className="flex flex-wrap gap-1.5 px-1">
                        {(uni.programs || ["Engineering", "Business"]).slice(0, 2).map((tag: string) => (
                          <Badge key={tag} className="bg-white text-[#001e40] text-[9px] border-slate-100 font-bold rounded-md px-2 py-0.5">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (4 cols): Deadlines & Timeline */}
          <div className="lg:col-span-4 space-y-8">
            {/* Quick Timeline Widget */}
            <div className="bg-white p-7 rounded-[36px] border border-slate-100/90 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-black text-[#001e40] tracking-tight">Upcoming Deadlines</h4>
                <Button
                  variant="ghost"
                  onClick={() => onNavigate("planner")}
                  className="text-xs font-bold text-slate-400 hover:text-[#001e40] p-0"
                >
                  Full Planner
                </Button>
              </div>

              <div className="space-y-5">
                <TimelineItem time="July 15" event="Koç Univ Regular Intake" desc="Final document upload" urgent />
                <TimelineItem time="Aug 01" event="Sabancı Scholarship Deadline" desc="Submit priority grant form" />
                <TimelineItem time="Aug 12" event="IELTS Official Score Verification" desc="Language hub upload" />
              </div>

              <Button
                onClick={() => onNavigate("planner")}
                className="w-full h-12 bg-slate-100 hover:bg-slate-200 text-[#001e40] font-black rounded-2xl shadow-none text-xs transition-all"
              >
                Go to Application Planner
              </Button>
            </div>

            {/* Quick Stats Summary */}
            <div className="bg-slate-50/80 p-6 rounded-[36px] border border-slate-100 space-y-4">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Application Summary</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-white rounded-2xl border border-slate-100">
                  <span className="text-xs font-bold text-slate-500">Shortlisted Universities</span>
                  <span className="text-sm font-black text-[#001e40]">4 Listed</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded-2xl border border-slate-100">
                  <span className="text-xs font-bold text-slate-500">Documents Verified</span>
                  <span className="text-sm font-black text-emerald-600">3 of 4</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded-2xl border border-slate-100">
                  <span className="text-xs font-bold text-slate-500">Active Scholarships</span>
                  <span className="text-sm font-black text-[#006875]">2 Eligible</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="w-full bg-[#001e40] text-white p-16 mt-20 -mx-10 w-[calc(100%+80px)] rounded-t-[60px]">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="space-y-4 text-center md:text-left">
              <h3 className="text-3xl font-black tracking-tighter">VIZYON</h3>
              <p className="text-white/40 text-sm">© 2024 VIZYON AI Intelligence. Empowering global education.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 text-xs font-black uppercase tracking-widest text-white/60">
              <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms</Link>
              <Link href="#" className="hover:text-white transition-colors">Support</Link>
            </div>
          </div>
        </footer>
      </main>

      {/* Modals */}
      <FindMyFitModal
        isOpen={isFindFitOpen}
        onClose={() => setIsFindFitOpen(false)}
        onSelectUniversity={(id) => onNavigate("university-detail", { id })}
      />

      <AddUniversityModal
        isOpen={isAddManualOpen}
        onClose={() => setIsAddManualOpen(false)}
      />
    </div>
  )
}

function TimelineItem({ time, event, desc, urgent = false }: { time: string; event: string; desc: string; urgent?: boolean }) {
  return (
    <div className="flex gap-3 group">
      <div className="flex flex-col items-center">
        <div className={`w-3 h-3 rounded-full ${urgent ? "bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.4)]" : "bg-[#00e3fd]"} z-10`} />
        <div className="w-0.5 h-full bg-slate-100 -mt-1 group-last:hidden" />
      </div>
      <div className="-mt-1 pb-4">
        <p className={`text-[10px] font-black uppercase tracking-widest ${urgent ? "text-rose-500" : "text-slate-400"}`}>{time}</p>
        <p className="text-xs font-black text-[#001e40] mt-0.5">{event}</p>
        <p className="text-[10px] font-bold text-slate-400 mt-0.5">{desc}</p>
      </div>
    </div>
  )
}

const defaultRecommendations = [
  {
    id: "koc-uni",
    name: "Koç University",
    location: "Istanbul, Turkey",
    match: "96%",
    programs: ["Engineering", "Full Scholarship"],
    image_url: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "sabanci-uni",
    name: "Sabancı University",
    location: "Istanbul, Turkey",
    match: "92%",
    programs: ["Computer Science", "Top 3 Rank"],
    image_url: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800&auto=format&fit=crop",
  },
]
