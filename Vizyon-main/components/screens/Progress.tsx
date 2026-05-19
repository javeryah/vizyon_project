"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Sidebar } from "@/components/sidebar"
import Link from "next/link"
import { motion } from "framer-motion"
import { AlertCircle, Calendar, CheckCircle, Clock, GraduationCap, Lightbulb, MessageSquare, Sparkles, Zap } from "lucide-react"
import { NavigateFunction } from "@/lib/types"

export default function ProgressTrackingPage({ onNavigate }: { onNavigate?: NavigateFunction }) {
  return (
    <div className="flex min-h-screen bg-[#f7f9fb]">
      <Sidebar currentScreen="progress" onNavigate={onNavigate} />

      {/* Main Content */}
      <main className="flex-1 ml-64 p-10 max-w-7xl mx-auto w-full">
        <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <h2 className="text-4xl font-black text-[#001e40] tracking-tight">Application Journey</h2>
            <p className="text-slate-500 mt-2 font-medium">Track your progress and optimize your university readiness.</p>
          </div>
          <div className="flex items-center gap-4 bg-white/70 backdrop-blur-md p-4 rounded-2xl border border-slate-100 shadow-sm">
            <Avatar className="w-12 h-12 border-2 border-white shadow-md">
              <AvatarImage src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYnHvEZ8qwC_0lEw_jTW-2dqTMhj8sDSmuMbMv9i1ay0yedpzoNclGJjwcDQDG_xQKtC4t2HFnMUqsr571YflcZPCnkGG-au1xo6kh0nmIzCIavm33eZHd46cQW7EPX0qFiuSWAfuR8KPjY-AnofiGlI7y_w2Vhv8CpUTqx0CEzEvqC6anqUpHPMV-HtwzFZxlqjXxMLt6evBVBLsLHpQ0PZGnz4Biij84-YfSudUXNzH3URcF3nY4ItLovR0V2SsD3y5G3odKHwE" />
              <AvatarFallback>AJ</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-bold text-[#001e40]">Alex Johnson</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">International Applicant</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-10">
            {/* Readiness Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/70 backdrop-blur-2xl p-10 rounded-[32px] border border-white shadow-[0_8px_32px_rgba(0,30,64,0.05)] flex flex-col md:flex-row items-center justify-between gap-10"
            >
              <div className="max-w-md space-y-6">
                <Badge className="bg-[#9cf0ff]/20 text-[#006875] border-none font-black px-4 py-1.5 rounded-full flex items-center gap-2 w-fit animate-pulse">
                  <Sparkles size={14} />
                  AI ANALYTICS ACTIVE
                </Badge>
                <h3 className="text-3xl font-black text-[#001e40] tracking-tight">Application Readiness</h3>
                <p className="text-slate-500 leading-relaxed">Your profile is looking strong! Complete your remaining document preparation to reach the 90th percentile of successful applicants.</p>
                <Button className="h-14 px-8 bg-[#001e40] hover:bg-[#003366] text-white rounded-2xl font-black shadow-xl active:scale-95 transition-all">
                  Complete Profile
                </Button>
              </div>

              <div className="relative w-48 h-48 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="96" cy="96" r="80" stroke="rgba(0,51,102,0.05)" strokeWidth="12" fill="transparent" />
                  <motion.circle
                    initial={{ strokeDashoffset: 502 }}
                    animate={{ strokeDashoffset: 502 - (502 * 0.78) }}
                    transition={{ duration: 2, delay: 0.5 }}
                    cx="96" cy="96" r="80" stroke="#00e3fd" strokeWidth="12" strokeDasharray="502" fill="transparent" strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-black text-[#001e40] items-center">78%</span>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ready</span>
                </div>
              </div>
            </motion.div>

            {/* Milestones */}
            <div className="bg-white p-10 rounded-[32px] border border-slate-50 shadow-sm space-y-10">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-black text-[#001e40] tracking-tight">Application Milestones</h3>
                <div className="flex gap-3">
                  <StatusIndicator color="bg-slate-200" label="Pending" />
                  <StatusIndicator color="bg-blue-500" label="In Progress" />
                  <StatusIndicator color="bg-[#00e3fd]" label="Completed" />
                </div>
              </div>

              <div className="relative pl-10 space-y-12">
                <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-slate-50"></div>

                <Milestone
                  title="Profile Completion"
                  desc="Personal details, academic history, and language proficiency verified."
                  status="Completed"
                  completed
                />
                <Milestone
                  title="AI University Matches"
                  desc="Top 5 Turkish universities identified based on your engineering preference."
                  status="Completed"
                  completed
                />
                <Milestone
                  title="Document Preparation"
                  desc="Uploading Statement of Purpose and Recommendation Letters."
                  status="In Progress"
                  progress={45}
                  active
                />
                <Milestone
                  title="Final Submission"
                  desc="Reviewing all data for official portal submission."
                  status="Pending"
                  pending
                />
              </div>
            </div>

            {/* Document Table */}
            <div className="bg-white rounded-[32px] border border-slate-50 shadow-sm overflow-hidden">
              <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Document Checklist</h3>
                <Button variant="ghost" className="text-[#001e40] font-bold text-xs">Manage Documents</Button>
              </div>
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow className="border-none">
                    <TableHead className="px-8 font-black text-[10px] uppercase tracking-widest">Document Name</TableHead>
                    <TableHead className="font-black text-[10px] uppercase tracking-widest">Status</TableHead>
                    <TableHead className="px-8 font-black text-[10px] uppercase tracking-widest">Last Updated</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <DocumentRow name="Passport Copy" status="Verified" date="Apr 12, 2024" verified />
                  <DocumentRow name="High School Transcript" status="Verified" date="Apr 12, 2024" verified />
                  <DocumentRow name="Statement of Purpose" status="Reviewing" date="Today" reviewing />
                  <DocumentRow name="Reference Letter 1" status="Missing" date="—" missing />
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 space-y-8">
            {/* AI Tips */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-[#001e40] p-8 rounded-[32px] text-white relative overflow-hidden shadow-2xl"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[60px] rounded-full -mr-12 -mt-12"></div>
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-2">
                  <Sparkles size={18} className="text-[#9cf0ff]" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#9cf0ff]">AI Strategy Tips</span>
                </div>
                <div className="space-y-6">
                  <Tip icon={<Lightbulb size={18} />} text="Include your extracurricular coding projects to boost your engineering match score." />
                  <Tip icon={<Zap size={18} />} text="Request your transcript translation today; average processing time is 5 days." />
                  <Tip icon={<GraduationCap size={18} />} text="ITU and METU scholarships close soon. Apply before May 15th." />
                </div>
                <Button className="w-full bg-[#9cf0ff] hover:bg-[#00daf3] text-[#001e40] font-black rounded-xl h-12 shadow-lg transition-all active:scale-95">
                  View All Suggestions
                </Button>
              </div>
            </motion.div>

            {/* Deadlines */}
            <div className="bg-white p-8 rounded-[32px] border border-slate-50 shadow-sm space-y-8">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-black text-[#001e40]">Upcoming Deadlines</h3>
                <span className="text-[10px] font-black text-slate-300 uppercase">2/5 Done</span>
              </div>
              <div className="space-y-4">
                <DeadlineItem title="METU Early Entry" date="In 3 Days" urgent />
                <DeadlineItem title="Scholarship Doc Hub" date="May 24, 2024" />
                <DeadlineItem title="General Fall Intake" date="June 15, 2024" disabled />
              </div>
              <Button variant="ghost" className="w-full text-[#001e40] font-bold text-xs hover:bg-slate-50">Sync to Calendar</Button>
            </div>

            {/* Help Card */}
            <div className="bg-slate-100/50 p-6 rounded-[32px] flex items-center gap-4 hover:bg-slate-100 transition-all cursor-pointer group">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                <MessageSquare size={24} className="text-[#001e40]" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#001e40]">Need help with docs?</p>
                <p className="text-xs text-slate-500 font-medium">Chat with our AI Mentor now.</p>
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
              <Link href="#" className="hover:text-white transition-colors">Partners</Link>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}

function StatusIndicator({ color, label }: { color: string, label: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${color}`} />
      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</span>
    </div>
  )
}

function Milestone({ title, desc, status, completed = false, active = false, pending = false, progress }: any) {
  return (
    <div className={`relative ${pending ? 'opacity-40' : ''}`}>
      <div className={`absolute -left-[29px] w-6 h-6 rounded-full border-4 border-white z-10 shadow-sm ${completed ? 'bg-[#00e3fd]' : active ? 'bg-blue-500' : 'bg-slate-100'
        }`} />
      <div className="flex justify-between items-start">
        <div className="flex-1 mr-8">
          <h4 className="font-bold text-[#001e40]">{title}</h4>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">{desc}</p>
          {active && progress && (
            <div className="mt-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black text-blue-500 uppercase">Progress</span>
                <span className="text-xs font-black text-[#001e40]">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2 bg-blue-50" />
            </div>
          )}
        </div>
        <Badge className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest border-none ${completed ? 'bg-emerald-50 text-emerald-600' : active ? 'bg-blue-50 text-blue-600' : 'bg-slate-50 text-slate-400'
          }`}>
          {status}
        </Badge>
      </div>
    </div>
  )
}

function DocumentRow({ name, status, date, verified = false, reviewing = false, missing = false }: any) {
  return (
    <TableRow className="hover:bg-slate-50/50 border-slate-50">
      <TableCell className="px-8 font-bold text-[#001e40] py-5">{name}</TableCell>
      <TableCell>
        <div className={`flex items-center gap-2 font-bold text-xs ${verified ? 'text-emerald-500' : reviewing ? 'text-blue-500' : 'text-rose-500'
          }`}>
          {verified ? <CheckCircle size={14} /> : reviewing ? <Clock size={14} /> : <AlertCircle size={14} />}
          {status}
        </div>
      </TableCell>
      <TableCell className="px-8 text-xs font-bold text-slate-400">{date}</TableCell>
    </TableRow>
  )
}

function Tip({ icon, text }: { icon: React.ReactNode, text: string }) {
  return (
    <div className="flex gap-4">
      <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
        {icon}
      </div>
      <p className="text-xs text-white/80 leading-relaxed">{text}</p>
    </div>
  )
}

function DeadlineItem({ title, date, urgent = false, disabled = false }: { title: string, date: string, urgent?: boolean, disabled?: boolean }) {
  return (
    <div className={`flex items-center justify-between p-4 rounded-2xl border-l-4 bg-slate-50/50 transition-all ${urgent ? 'border-rose-500' : disabled ? 'border-slate-200 opacity-50' : 'border-[#00e3fd]'
      }`}>
      <div>
        <p className="text-sm font-bold text-[#001e40]">{title}</p>
        <p className={`text-[10px] font-black uppercase mt-1 ${urgent ? 'text-rose-500' : 'text-slate-400'}`}>{date}</p>
      </div>
      <Calendar size={18} className="text-slate-200" />
    </div>
  )
}
