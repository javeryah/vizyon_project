"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Sidebar } from "@/components/sidebar"
import Link from "next/link"
import { motion } from "framer-motion"
import { Bell, BrainCircuit, ChevronRight, Clock, FileText, Sparkles, TrendingUp } from "lucide-react"
import { NavigateFunction } from "@/lib/types"

export default function StudentDashboardPage({ onNavigate }: { onNavigate: NavigateFunction }) {
  return (
    <div className="flex min-h-screen bg-[#f7f9fb]">
      <Sidebar currentScreen="dashboard" onNavigate={onNavigate} />

      {/* Main Content */}
      <main className="flex-1 ml-64 p-10 max-w-7xl mx-auto w-full">
        {/* Header */}
        <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h2 className="text-4xl font-black text-[#001e40] tracking-tight">Welcome back, Alex! 👋</h2>
            <p className="text-slate-500 mt-2 font-medium">Your application cycle is in full swing. Here&apos;s your status.</p>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" className="h-12 w-12 rounded-2xl border-slate-200 bg-white shadow-sm relative">
              <Bell size={20} className="text-slate-600" />
              <span className="absolute top-3 right-3 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </Button>
            <div className="flex items-center gap-4 bg-white/70 backdrop-blur-md p-2 pr-4 rounded-2xl border border-slate-100 shadow-sm">
              <Avatar className="w-10 h-10 border-2 border-white shadow-sm">
                <AvatarImage src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYnHvEZ8qwC_0lEw_jTW-2dqTMhj8sDSmuMbMv9i1ay0yedpzoNclGJjwcDQDG_xQKtC4t2HFnMUqsr571YflcZPCnkGG-au1xo6kh0nmIzCIavm33eZHd46cQW7EPX0qFiuSWAfuR8KPjY-AnofiGlI7y_w2Vhv8CpUTqx0CEzEvqC6anqUpHPMV-HtwzFZxlqjXxMLt6evBVBLsLHpQ0PZGnz4Biij84-YfSudUXNzH3URcF3nY4ItLovR0V2SsD3y5G3odKHwE" />
                <AvatarFallback>AJ</AvatarFallback>
              </Avatar>
              <div className="hidden md:block">
                <p className="text-xs font-black text-[#001e40]">Alex Johnson</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Premium User</p>
              </div>
            </div>
          </div>
        </header>

        {/* Top Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <StatCard title="Ready to Apply" value="78%" change="+12%" icon={<TrendingUp className="text-emerald-500" />} />
          <StatCard title="Univ. Matches" value="12" change="5 New" icon={<Sparkles className="text-cyan-500" />} />
          <StatCard title="Programs Matches" value="28" change="8 New" icon={<BrainCircuit className="text-purple-500" />} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Progress & Insights */}
          <div className="lg:col-span-8 space-y-10">
            {/* Primary Action / Status Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-[#001e40] to-[#003366] p-10 rounded-[40px] text-white relative overflow-hidden shadow-2xl"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-400/10 blur-[100px] rounded-full -mr-32 -mt-32"></div>
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                <div className="space-y-6">
                  <Badge className="bg-cyan-400/20 text-[#00e3fd] border-none font-black px-4 py-1.5 rounded-full flex items-center gap-2 w-fit">
                    <Sparkles size={14} />
                    AI ADMISSION ENGINE
                  </Badge>
                  <h3 className="text-3xl font-black leading-tight tracking-tighter">Your admission chances are <span className="text-[#00e3fd]">Rising</span>.</h3>
                  <p className="text-white/60 font-medium max-w-md">Our AI analyzed your recent SAT update. You now qualify for priority admission at Koç and Sabancı University.</p>
                  <div className="flex gap-4">
                    <Button className="bg-[#00e3fd] hover:bg-[#00daf3] text-[#001f24] font-black rounded-xl h-14 px-8 shadow-xl">
                      View Analysis
                    </Button>
                    <Button variant="outline" className="border-white/30 hover:bg-white/10 text-white font-bold rounded-xl h-14 px-8 backdrop-blur-sm">
                      Update Profile
                    </Button>
                  </div>
                </div>
                <div className="relative w-40 h-40 shrink-0">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="80" cy="80" r="70" stroke="rgba(255,255,255,0.05)" strokeWidth="12" fill="transparent" />
                    <motion.circle
                      initial={{ strokeDashoffset: 440 }}
                      animate={{ strokeDashoffset: 440 - (440 * 0.78) }}
                      transition={{ duration: 2, delay: 0.5 }}
                      cx="80" cy="80" r="70" stroke="#00e3fd" strokeWidth="12" strokeDasharray="440" fill="transparent" strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center">
                    <span className="text-4xl font-black">78%</span>
                    <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Score</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* University Recommendations */}
            <div className="bg-white p-10 rounded-[40px] border border-slate-50 shadow-sm space-y-10">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-black text-[#001e40] tracking-tight">Top Recommendations for You</h3>
                <Button variant="ghost" className="text-[#001e40] font-black text-xs group">
                  See All <ChevronRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <UniversityMiniCard
                  name="Koç University"
                  location="Istanbul"
                  match="94%"
                  tags={["Engineering", "Full Scholarship"]}
                  img="https://lh3.googleusercontent.com/aida-public/AB6AXuBTltCfbmstZ5yJvC0suj_IdhfA8o6pWFYHDV0nrSjEU_Qgpb8rOALXef5PC8_Ov9yth5abeh1l0Qrw7SEV6RorD-YtRbXRNpOm6wPEnNfe2VPeY4QPR62MRPNKRaJdIzSLqcNyktikP2pg68BLqDbz0Lh6_AR0C0OqCOW458NJBALmQFPSMq9XxzMq4msOdCPHcQDUBSjgz5dRiavLqHIANFWvVtPHBtBDwTaU_uuP9kRLT0FLKI9dXONXX34mJJoIsWNIVjN3Uuw"
                />
                <UniversityMiniCard
                  name="Sabancı University"
                  location="Istanbul"
                  match="89%"
                  tags={["Computer Science", "Top 3"]}
                  img="https://lh3.googleusercontent.com/aida-public/AB6AXuBUSN_-FBVcyg7TCKenHSPskZVl3SJkXCL3ECgxPbfTfvKTwIdrci00bnpEuhfx_NYlHJfuaHt1ZddVMAsNejYP-rBObNj1cWOeSVyrvxuPJ4dmsPT-JqrIb9nnde35zbFfeERNhPhL8I-hlfxSf7cP9hgmkWD8LvcYo7nz4t8RuO81pY80wxIhiG0PXbX7KZej-xeIuIcT0OTk-TU3S-x0d-kzyz2ueXP8-wxdjGSLhj7RA3suitaBuU8jLfR7YWIKGkBbon_R1eI"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Planner & Activity */}
          <div className="lg:col-span-4 space-y-10">
            {/* Quick Planner */}
            <div className="bg-white p-8 rounded-[40px] border border-slate-50 shadow-sm space-y-8">
              <h4 className="text-xl font-black text-[#001e40] tracking-tight">Timeline</h4>
              <div className="space-y-6">
                <TimelineItem time="July 15" event="Application Deadline" desc="Koç University Regular Intake" urgent />
                <TimelineItem time="Aug 01" event="Scholarship Priority" desc="Document Hub Submission" />
                <TimelineItem time="Aug 12" event="IELTS Verification" desc="Upload Official Report" />
              </div>
              <Button className="w-full h-14 bg-[#f2f4f6] hover:bg-slate-200 text-[#001e40] font-black rounded-2xl shadow-none transition-all">
                Full Planner
              </Button>
            </div>

            {/* Recent Activity */}
            <div className="space-y-6">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest pl-2">Recent Activity</h4>
              <div className="space-y-4">
                <ActivityItem text="Transcript Verified" time="2h ago" type="success" />
                <ActivityItem text="SOP Draft Saved" time="5h ago" type="info" />
                <ActivityItem text="New Match Alert: Sabanci" time="Yesterday" type="alert" />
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
    </div>
  )
}

function StatCard({ title, value, change, icon }: any) {
  return (
    <div className="bg-white p-6 rounded-[32px] border border-slate-50 shadow-sm space-y-4 hover:shadow-md transition-all">
      <div className="flex justify-between items-center">
        <div className="p-3 bg-slate-50 rounded-2xl">{icon}</div>
        <span className="text-[10px] font-black text-emerald-500 bg-emerald-50 px-2 py-1 rounded-full">{change}</span>
      </div>
      <div>
        <p className="text-xs font-black text-slate-300 uppercase tracking-widest">{title}</p>
        <p className="text-3xl font-black text-[#001e40] mt-1">{value}</p>
      </div>
    </div>
  )
}

function UniversityMiniCard({ name, location, match, tags, img }: any) {
  return (
    <div className="group bg-slate-50/50 rounded-[32px] border border-slate-50 overflow-hidden hover:bg-white hover:shadow-xl transition-all p-4">
      <div className="h-32 rounded-2xl overflow-hidden mb-4 relative">
        <img src={img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-[#001e40] shadow-sm">
          {match} MATCH
        </div>
      </div>
      <h4 className="font-bold text-[#001e40] px-2">{name}</h4>
      <p className="text-xs text-slate-400 px-2 mb-4">{location}, Turkey</p>
      <div className="flex flex-wrap gap-2 px-2">
        {tags.map((tag: string) => (
          <Badge key={tag} className="bg-white text-[#001e40] text-[10px] border-slate-100 font-bold rounded-full">
            {tag}
          </Badge>
        ))}
      </div>
    </div>
  )
}

function TimelineItem({ time, event, desc, urgent = false }: any) {
  return (
    <div className="flex gap-4 group">
      <div className="flex flex-col items-center">
        <div className={`w-3 h-3 rounded-full ${urgent ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.4)]' : 'bg-[#00e3fd]'} z-10`} />
        <div className="w-0.5 h-full bg-slate-100 -mt-1 group-last:hidden" />
      </div>
      <div className="-mt-1.5 pb-6">
        <p className={`text-[10px] font-black uppercase tracking-widest ${urgent ? 'text-rose-500' : 'text-slate-400'}`}>{time}</p>
        <p className="text-sm font-black text-[#001e40] mt-0.5">{event}</p>
        <p className="text-[10px] font-bold text-slate-500 mt-0.5">{desc}</p>
      </div>
    </div>
  )
}

function ActivityItem({ text, time, type }: any) {
  const colors = {
    success: "bg-emerald-500",
    info: "bg-blue-500",
    alert: "bg-[#00e3fd]"
  }
  return (
    <div className="flex items-center gap-4 p-4 bg-white/50 rounded-2xl border border-slate-50">
      <div className={`w-2 h-2 rounded-full ${(colors as any)[type]}`} />
      <div className="flex-1">
        <p className="text-xs font-bold text-[#001e40]">{text}</p>
      </div>
      <span className="text-[10px] font-black text-slate-300">{time}</span>
    </div>
  )
}
