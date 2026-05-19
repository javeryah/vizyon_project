"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"
import { Sidebar } from "@/components/sidebar"
import Link from "next/link"
import { motion } from "framer-motion"
import { useState } from "react"
import { AlertCircle, BrainCircuit, Plus } from "lucide-react"
import { NavigateFunction } from "@/lib/types"

export default function ApplicationPlannerPage({ onNavigate }: { onNavigate?: NavigateFunction }) {
  const [date, setDate] = useState<Date | undefined>(new Date())

  return (
    <div className="flex min-h-screen bg-[#f7f9fb]">
      <Sidebar currentScreen="planner" onNavigate={onNavigate} />

      {/* Main Content */}
      <main className="flex-1 ml-64 p-10 max-w-7xl mx-auto w-full">
        <header className="mb-12 flex justify-between items-end">
          <div>
            <h2 className="text-4xl font-black text-[#001e40] tracking-tight">Application Planner</h2>
            <p className="text-slate-500 mt-2 font-medium">Manage your deadlines and task list across all universities.</p>
          </div>
          <Button className="bg-[#001e40] hover:bg-[#003366] text-white rounded-2xl h-12 px-6 font-bold shadow-lg flex gap-2">
            <Plus size={20} />
            New Task
          </Button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Tasks & Calendar */}
          <div className="lg:col-span-8 space-y-10">
            {/* Task Checklist */}
            <div className="bg-white p-10 rounded-[40px] border border-slate-50 shadow-sm space-y-8">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-black text-[#001e40] tracking-tight">Upcoming Tasks</h3>
                <div className="flex gap-2">
                  <Badge className="bg-blue-50 text-blue-600 border-none font-bold">4 Pending</Badge>
                  <Badge className="bg-emerald-50 text-emerald-600 border-none font-bold">12 Done</Badge>
                </div>
              </div>

              <div className="space-y-4">
                <PlannerTask
                  title="Upload Official SAT Report"
                  university="Sabancı University"
                  date="Due in 2 days"
                  category="Documents"
                  urgent
                />
                <PlannerTask
                  title="Finalize Statement of Purpose"
                  university="Koç University"
                  date="Due in 5 days"
                  category="Writing"
                />
                <PlannerTask
                  title="Request Teacher Recommendation"
                  university="METU"
                  date="Due in 1 week"
                  category="Reference"
                />
                <PlannerTask
                  title="Pay Application Fee"
                  university="Istanbul Technical"
                  date="July 10"
                  category="Payment"
                  completed
                />
              </div>
            </div>

            {/* University Specific Deadlines */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <UniDeadlineCard
                name="Koç University"
                deadline="July 15"
                progress={85}
                tasks="2 left"
              />
              <UniDeadlineCard
                name="Sabancı University"
                deadline="July 30"
                progress={60}
                tasks="5 left"
              />
            </div>
          </div>

          {/* Right Column: Calendar & AI Insights */}
          <div className="lg:col-span-4 space-y-10">
            {/* Calendar Widget */}
            <div className="bg-white p-8 rounded-[40px] border border-slate-50 shadow-sm">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md"
              />
            </div>

            {/* AI Optimization Tip */}
            <div className="bg-[#001e40] p-8 rounded-[40px] text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/20 blur-[60px] rounded-full -mr-12 -mt-12"></div>
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-2">
                  <BrainCircuit size={18} className="text-[#00e3fd]" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#00e3fd]">Planner Insight</span>
                </div>
                <p className="text-sm font-medium leading-relaxed">
                  Based on your pace, we recommend finishing the **Statement of Purpose** 48 hours early to allow for our AI content review.
                </p>
                <Button className="w-full bg-[#00e3fd] hover:bg-[#00daf3] text-[#001f24] font-black rounded-xl h-12 shadow-lg active:scale-95 transition-all">
                  Optimize Schedule
                </Button>
              </div>
            </div>

            {/* Critical Reminders */}
            <div className="space-y-4">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest pl-2">Critical Reminders</h4>
              <div className="p-6 bg-rose-50 rounded-[32px] border border-rose-100 flex gap-4">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                  <AlertCircle className="text-rose-500" size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-rose-900">Transcript Translation</p>
                  <p className="text-xs text-rose-700/70 font-medium mt-0.5">Average wait is 5 days. Start now!</p>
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
    </div>
  )
}

function PlannerTask({ title, university, date, category, urgent = false, completed = false }: any) {
  return (
    <div className={`flex items-center gap-6 p-6 rounded-[32px] border transition-all ${completed ? 'bg-slate-50/50 opacity-60 border-transparent' : 'bg-white border-slate-50 hover:shadow-lg'
      }`}>
      <Checkbox checked={completed} className="w-6 h-6 rounded-lg border-slate-200" />
      <div className="flex-1">
        <div className="flex items-center gap-3">
          <p className={`font-bold text-[#001e40] ${completed ? 'line-through text-slate-400' : ''}`}>{title}</p>
          <Badge variant="outline" className="text-[10px] font-black uppercase tracking-tighter border-slate-100">{category}</Badge>
        </div>
        <p className="text-xs text-slate-400 font-medium mt-1">{university}</p>
      </div>
      <div className="text-right">
        <p className={`text-[10px] font-black uppercase ${urgent ? 'text-rose-500' : 'text-slate-400'}`}>{date}</p>
      </div>
    </div>
  )
}

function UniDeadlineCard({ name, deadline, progress, tasks }: any) {
  return (
    <div className="bg-white p-8 rounded-[40px] border border-slate-50 shadow-sm space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-black text-[#001e40] tracking-tight">{name}</h4>
          <p className="text-xs text-slate-400 font-bold mt-1">DEADLINE: {deadline}</p>
        </div>
        <Badge className="bg-[#00e3fd]/20 text-[#006875] border-none font-black">{tasks}</Badge>
      </div>
      <div className="space-y-3">
        <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-400">
          <span>Readiness</span>
          <span className="text-[#001e40]">{progress}%</span>
        </div>
        <div className="h-2 bg-slate-50 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-full bg-[#001e40]"
          />
        </div>
      </div>
    </div>
  )
}
