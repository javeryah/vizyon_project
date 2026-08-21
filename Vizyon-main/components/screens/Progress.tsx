"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Sidebar } from "@/components/sidebar"
import Link from "next/link"
import { motion } from "framer-motion"
import { AlertCircle, Calendar, CheckCircle, Clock, GraduationCap, Lightbulb, MessageSquare, Sparkles, Zap, FileText, ArrowRight } from "lucide-react"
import { NavigateFunction } from "@/lib/types"

export default function ProgressTrackingPage({ onNavigate }: { onNavigate?: NavigateFunction }) {
  return (
    <div className="flex min-h-screen bg-[#f7f9fb]">
      <Sidebar currentScreen="progress" onNavigate={onNavigate} />

      {/* Main Content */}
      <main className="flex-1 ml-64 p-10 max-w-7xl mx-auto w-full space-y-10">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h2 className="text-4xl font-black text-[#001e40] tracking-tight">Application Journey</h2>
            <p className="text-slate-500 mt-1 font-medium text-sm">Track your overall admission readiness and milestone progress.</p>
          </div>
          <div className="flex items-center gap-3.5 bg-white/80 backdrop-blur-md p-2 pr-4 rounded-2xl border border-slate-100 shadow-sm">
            <Avatar className="w-10 h-10 border-2 border-white shadow-sm">
              <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop" />
              <AvatarFallback>AJ</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-xs font-bold text-[#001e40]">Alex Johnson</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">International Applicant</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Readiness Gauge Banner */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/80 backdrop-blur-2xl p-8 rounded-[36px] border border-white shadow-sm flex flex-col md:flex-row items-center justify-between gap-8"
            >
              <div className="max-w-md space-y-4">
                <Badge className="bg-[#9cf0ff]/30 text-[#006875] border-none font-bold px-3 py-1 rounded-full flex items-center gap-1.5 w-fit text-xs">
                  <Sparkles size={14} />
                  AI READINESS ANALYTICS
                </Badge>
                <h3 className="text-3xl font-black text-[#001e40] tracking-tight">78% Overall Readiness</h3>
                <p className="text-slate-500 leading-relaxed text-xs font-medium">
                  Your profile is in the top 20% of successful candidates. Complete transcript translation to reach 90%+ readiness.
                </p>
                <Button
                  onClick={() => onNavigate && onNavigate("profile")}
                  className="h-12 px-6 bg-[#001e40] hover:bg-[#003366] text-white rounded-2xl font-black text-xs shadow-md active:scale-95 transition-all"
                >
                  Update Profile Details
                </Button>
              </div>

              <div className="relative w-40 h-40 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="80" cy="80" r="66" stroke="rgba(0,51,102,0.06)" strokeWidth="10" fill="transparent" />
                  <motion.circle
                    initial={{ strokeDashoffset: 414 }}
                    animate={{ strokeDashoffset: 414 - (414 * 0.78) }}
                    transition={{ duration: 1.8 }}
                    cx="80"
                    cy="80"
                    r="66"
                    stroke="#00e3fd"
                    strokeWidth="10"
                    strokeDasharray="414"
                    fill="transparent"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-black text-[#001e40]">78%</span>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Complete</span>
                </div>
              </div>
            </motion.div>

            {/* Milestones */}
            <div className="bg-white p-8 rounded-[36px] border border-slate-100/90 shadow-sm space-y-8">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-black text-[#001e40] tracking-tight">Application Milestones</h3>
                <div className="flex gap-3">
                  <StatusIndicator color="bg-slate-300" label="Pending" />
                  <StatusIndicator color="bg-blue-500" label="In Progress" />
                  <StatusIndicator color="bg-[#00e3fd]" label="Completed" />
                </div>
              </div>

              <div className="relative pl-8 space-y-8">
                <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-slate-100" />

                <Milestone
                  title="Profile Completion"
                  desc="Personal details, academic scores, and study preferences verified."
                  status="Completed"
                  completed
                />
                <Milestone
                  title="AI University Matching"
                  desc="Matched with top 5 Turkish engineering universities."
                  status="Completed"
                  completed
                />
                <Milestone
                  title="Document Preparation & SOP"
                  desc="Uploading Statement of Purpose and official transcript translation."
                  status="In Progress"
                  progress={45}
                  active
                />
                <Milestone
                  title="Final Submission & Review"
                  desc="Final check before portal submission."
                  status="Pending"
                  pending
                />
              </div>
            </div>

            {/* Document Checklist Table */}
            <div className="bg-white rounded-[36px] border border-slate-100/90 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Document Verification Checklist</h3>
                <Button variant="ghost" onClick={() => onNavigate && onNavigate("profile")} className="text-[#001e40] font-bold text-xs">
                  Manage Files
                </Button>
              </div>
              <Table>
                <TableHeader className="bg-slate-50/60">
                  <TableRow className="border-none">
                    <TableHead className="px-6 font-black text-[10px] uppercase tracking-widest">Document Name</TableHead>
                    <TableHead className="font-black text-[10px] uppercase tracking-widest">Status</TableHead>
                    <TableHead className="px-6 font-black text-[10px] uppercase tracking-widest">Last Updated</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <DocumentRow name="Passport Copy (Valid)" status="Verified" date="Apr 12, 2024" verified />
                  <DocumentRow name="High School Transcript" status="Verified" date="Apr 12, 2024" verified />
                  <DocumentRow name="Statement of Purpose (SOP)" status="Reviewing" date="Today" reviewing />
                  <DocumentRow name="Official Reference Letter" status="Missing" date="—" missing />
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 space-y-8">
            {/* AI Tips */}
            <div className="bg-[#001e40] p-7 rounded-[36px] text-white relative overflow-hidden shadow-2xl space-y-5">
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-[#00e3fd]" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#00e3fd]">AI Strategy Tips</span>
              </div>
              <div className="space-y-4">
                <Tip icon={<Lightbulb size={16} />} text="Include extracurricular coding projects to boost your engineering match score." />
                <Tip icon={<Zap size={16} />} text="Request transcript translation today; average waiting time is 5 days." />
              </div>
            </div>

            {/* Help Hub */}
            <div
              onClick={() => onNavigate && onNavigate("planner")}
              className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex items-center gap-4 hover:border-slate-200 transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-[#001e40] group-hover:scale-105 transition-transform shrink-0">
                <MessageSquare size={22} />
              </div>
              <div>
                <p className="text-xs font-black text-[#001e40]">Need SOP Assistance?</p>
                <p className="text-[11px] text-slate-400 font-medium">Use AI Assistant in My Planner</p>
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

function StatusIndicator({ color, label }: { color: string, label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className={`w-2 h-2 rounded-full ${color}`} />
      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</span>
    </div>
  )
}

function Milestone({ title, desc, status, completed = false, active = false, pending = false, progress }: { title: string; desc: string; status: string; completed?: boolean; active?: boolean; pending?: boolean; progress?: number }) {
  return (
    <div className={`relative ${pending ? "opacity-50" : ""}`}>
      <div
        className={`absolute -left-[27px] w-5 h-5 rounded-full border-4 border-white z-10 shadow-sm ${
          completed ? "bg-[#00e3fd]" : active ? "bg-blue-500" : "bg-slate-200"
        }`}
      />
      <div className="flex justify-between items-start">
        <div className="flex-1 mr-6">
          <h4 className="font-black text-[#001e40] text-sm">{title}</h4>
          <p className="text-xs text-slate-500 mt-0.5 leading-relaxed font-medium">{desc}</p>
          {active && progress && (
            <div className="mt-3 space-y-1.5">
              <div className="flex justify-between items-center text-[10px] font-black uppercase">
                <span className="text-blue-600">Progress</span>
                <span className="text-[#001e40]">{progress}%</span>
              </div>
              <Progress value={progress} className="h-1.5 bg-blue-50" />
            </div>
          )}
        </div>
        <Badge
          className={`rounded-full px-3 py-0.5 text-[9px] font-black uppercase tracking-widest border-none ${
            completed ? "bg-emerald-50 text-emerald-700" : active ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-400"
          }`}
        >
          {status}
        </Badge>
      </div>
    </div>
  )
}

function DocumentRow({ name, status, date, verified = false, reviewing = false, missing = false }: { name: string; status: string; date?: string; verified?: boolean; reviewing?: boolean; missing?: boolean }) {
  return (
    <TableRow className="hover:bg-slate-50/50 border-slate-100">
      <TableCell className="px-6 font-bold text-[#001e40] py-4 text-xs">{name}</TableCell>
      <TableCell>
        <div className={`flex items-center gap-1.5 font-bold text-xs ${verified ? "text-emerald-600" : reviewing ? "text-blue-600" : "text-rose-500"}`}>
          {verified ? <CheckCircle size={14} /> : reviewing ? <Clock size={14} /> : <AlertCircle size={14} />}
          {status}
        </div>
      </TableCell>
      <TableCell className="px-6 text-xs font-bold text-slate-400">{date}</TableCell>
    </TableRow>
  )
}

function Tip({ icon, text }: { icon: React.ReactNode, text: string }) {
  return (
    <div className="flex gap-3">
      <div className="w-7 h-7 bg-white/10 rounded-lg flex items-center justify-center shrink-0">{icon}</div>
      <p className="text-xs text-white/80 leading-relaxed font-medium">{text}</p>
    </div>
  )
}
