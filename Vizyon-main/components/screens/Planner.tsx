"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Sidebar } from "@/components/sidebar"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { AlertCircle, BrainCircuit, Plus, CheckCircle2, Sparkles, PenTool, FileText, Send } from "lucide-react"
import { NavigateFunction } from "@/lib/types"

interface TaskItem {
  id: string
  title: string
  university: string
  date: string
  category: string
  urgent?: boolean
  completed?: boolean
}

export default function ApplicationPlannerPage({ onNavigate }: { onNavigate?: NavigateFunction }) {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [filterCategory, setFilterCategory] = useState("all")

  // Tasks state
  const [tasks, setTasks] = useState<TaskItem[]>([
    {
      id: "1",
      title: "Upload Official SAT Score Report",
      university: "Sabancı University",
      date: "Due in 2 days",
      category: "Documents",
      urgent: true,
      completed: false,
    },
    {
      id: "2",
      title: "Finalize Statement of Purpose (SOP)",
      university: "Koç University",
      date: "Due in 5 days",
      category: "Writing",
      urgent: false,
      completed: false,
    },
    {
      id: "3",
      title: "Request Teacher Recommendation Letter",
      university: "Middle East Technical University",
      date: "Due in 1 week",
      category: "Reference",
      urgent: false,
      completed: false,
    },
    {
      id: "4",
      title: "Pay Application Processing Fee",
      university: "Istanbul Technical University",
      date: "July 10",
      category: "Payment",
      urgent: false,
      completed: true,
    },
  ])

  // Modals state
  const [isNewTaskOpen, setIsNewTaskOpen] = useState(false)
  const [isSopAssistantOpen, setIsSopAssistantOpen] = useState(false)

  // New task form state
  const [newTitle, setNewTitle] = useState("")
  const [newUni, setNewUni] = useState("")
  const [newCategory, setNewCategory] = useState("Documents")

  // SOP AI Assistant state
  const [sopDraft, setSopDraft] = useState("")
  const [sopFeedback, setSopFeedback] = useState<string | null>(null)
  const [isAnalyzingSop, setIsAnalyzingSop] = useState(false)

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim()) return

    const newTask: TaskItem = {
      id: String(Date.now()),
      title: newTitle.trim(),
      university: newUni.trim() || "General Admission",
      date: "Upcoming",
      category: newCategory,
      completed: false,
    }

    setTasks([newTask, ...tasks])
    setNewTitle("")
    setNewUni("")
    setIsNewTaskOpen(false)
  }

  const handleAnalyzeSop = () => {
    if (!sopDraft.trim()) return
    setIsAnalyzingSop(true)

    setTimeout(() => {
      setIsAnalyzingSop(false)
      setSopFeedback(
        "✨ SOP Analysis Complete: Excellent academic clarity! We recommend strengthening your specific research goals under Koç University's AI faculty to increase match probability."
      )
    }, 1200)
  }

  const filteredTasks = tasks.filter(
    (t) => filterCategory === "all" || t.category.toLowerCase() === filterCategory.toLowerCase()
  )

  const pendingCount = tasks.filter((t) => !t.completed).length
  const completedCount = tasks.filter((t) => t.completed).length

  return (
    <div className="flex min-h-screen bg-[#f7f9fb]">
      <Sidebar currentScreen="planner" onNavigate={onNavigate} />

      {/* Main Content */}
      <main className="flex-1 ml-64 p-10 max-w-7xl mx-auto w-full space-y-10">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <h2 className="text-4xl font-black text-[#001e40] tracking-tight">Application Planner</h2>
            <p className="text-slate-500 mt-1 font-medium text-sm">
              Manage your deadlines, document checklists, and SOP writing across all universities.
            </p>
          </div>
          <div className="flex gap-3">
            {/* Requirement #2: SOP / Essay Assistance Entry point */}
            <Button
              onClick={() => setIsSopAssistantOpen(true)}
              className="bg-[#00e3fd]/20 hover:bg-[#00e3fd]/30 text-[#006875] border border-[#00e3fd]/40 rounded-2xl h-12 px-5 font-black text-xs gap-2"
            >
              <PenTool size={16} />
              SOP & Essay AI Assistant
            </Button>
            <Button
              onClick={() => setIsNewTaskOpen(true)}
              className="bg-[#001e40] hover:bg-[#003366] text-white rounded-2xl h-12 px-6 font-bold shadow-lg text-xs gap-2 active:scale-95 transition-all"
            >
              <Plus size={18} />
              New Task
            </Button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Tasks & Category Filter */}
          <div className="lg:col-span-8 space-y-8">
            {/* Task Checklist Card */}
            <div className="bg-white p-8 rounded-[36px] border border-slate-100/90 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h3 className="text-2xl font-black text-[#001e40] tracking-tight">Upcoming Admission Tasks</h3>
                  <p className="text-xs text-slate-400 font-medium">Click checkbox to mark completed.</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-blue-50 text-blue-700 border-none font-bold text-xs px-3 py-1">
                    {pendingCount} Pending
                  </Badge>
                  <Badge className="bg-emerald-50 text-emerald-700 border-none font-bold text-xs px-3 py-1">
                    {completedCount} Completed
                  </Badge>
                </div>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                {["all", "Documents", "Writing", "Reference", "Payment"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`text-xs font-bold px-3.5 py-1.5 rounded-xl border transition-all ${
                      filterCategory === cat
                        ? "bg-[#001e40] text-white border-[#001e40]"
                        : "bg-slate-50 text-slate-600 border-slate-100 hover:bg-slate-100"
                    }`}
                  >
                    {cat === "all" ? "All Categories" : cat}
                  </button>
                ))}
              </div>

              {/* Task Items */}
              <div className="space-y-3 pt-2">
                {filteredTasks.map((t) => (
                  <div
                    key={t.id}
                    className={`flex items-center gap-4 p-5 rounded-[24px] border transition-all ${
                      t.completed
                        ? "bg-slate-50/50 opacity-60 border-slate-100"
                        : "bg-white border-slate-100 hover:shadow-md hover:border-slate-200"
                    }`}
                  >
                    <Checkbox
                      checked={t.completed}
                      onCheckedChange={() => toggleTask(t.id)}
                      className="w-5 h-5 rounded-lg border-slate-300"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className={`font-bold text-sm text-[#001e40] ${t.completed ? "line-through text-slate-400" : ""}`}>
                          {t.title}
                        </p>
                        <Badge variant="outline" className="text-[9px] font-black uppercase border-slate-100 text-slate-400 rounded-md">
                          {t.category}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-400 font-medium mt-0.5">{t.university}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-[10px] font-black uppercase ${t.urgent ? "text-rose-500" : "text-slate-400"}`}>
                        {t.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* University Specific Deadlines Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <UniDeadlineCard name="Koç University" deadline="July 15" progress={85} tasks="2 left" />
              <UniDeadlineCard name="Sabancı University" deadline="July 30" progress={60} tasks="5 left" />
            </div>
          </div>

          {/* Right Column: Calendar Widget & AI Strategy */}
          <div className="lg:col-span-4 space-y-8">
            {/* Calendar Widget */}
            <div className="bg-white p-7 rounded-[36px] border border-slate-100/90 shadow-sm flex flex-col items-center">
              <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-md" />
            </div>

            {/* AI Optimization Banner */}
            <div className="bg-[#001e40] p-7 rounded-[36px] text-white relative overflow-hidden shadow-2xl space-y-5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/20 blur-[60px] rounded-full -mr-12 -mt-12" />
              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-2">
                  <BrainCircuit size={18} className="text-[#00e3fd]" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#00e3fd]">Planner AI Tip</span>
                </div>
                <p className="text-xs font-medium leading-relaxed">
                  Finish your **Statement of Purpose (SOP)** 48 hours before July 15th to allow our AI reviewer to inspect language tone.
                </p>
                <Button
                  onClick={() => setIsSopAssistantOpen(true)}
                  className="w-full bg-[#00e3fd] hover:bg-[#00daf3] text-[#001f24] font-black rounded-xl h-11 text-xs shadow-lg active:scale-95 transition-all"
                >
                  Open SOP Assistant
                </Button>
              </div>
            </div>

            {/* Urgent Reminders */}
            <div className="p-6 bg-rose-50/80 rounded-[32px] border border-rose-100 flex gap-4">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm text-rose-500">
                <AlertCircle size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-rose-950">Transcript Translation</p>
                <p className="text-[11px] text-rose-700 font-medium mt-0.5">Average wait time is 5 days in Turkey. Start now!</p>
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

      {/* New Task Modal */}
      <Dialog open={isNewTaskOpen} onOpenChange={setIsNewTaskOpen}>
        <DialogContent className="max-w-md bg-white rounded-[32px] p-6 border border-slate-100">
          <DialogHeader>
            <DialogTitle className="text-xl font-black text-[#001e40]">Add New Task</DialogTitle>
            <DialogDescription className="text-xs text-slate-500">Keep track of your custom application requirements.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddTask} className="space-y-4 mt-2">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Task Title *</label>
              <Input
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Upload High School Transcript"
                className="h-11 bg-slate-50 border-slate-100 rounded-xl font-bold text-xs text-[#001e40]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">University Name</label>
              <Input
                value={newUni}
                onChange={(e) => setNewUni(e.target.value)}
                placeholder="e.g. Koç University"
                className="h-11 bg-slate-50 border-slate-100 rounded-xl font-bold text-xs text-[#001e40]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Category</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="w-full h-11 bg-slate-50 border border-slate-100 rounded-xl font-bold text-xs text-[#001e40] px-3"
              >
                <option value="Documents">Documents</option>
                <option value="Writing">Writing / SOP</option>
                <option value="Reference">Reference Letter</option>
                <option value="Payment">Payment</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="ghost" onClick={() => setIsNewTaskOpen(false)} className="h-10 text-xs rounded-xl font-bold">
                Cancel
              </Button>
              <Button type="submit" className="h-10 px-5 bg-[#001e40] text-white font-bold text-xs rounded-xl">
                Add Task
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* SOP & Essay Assistant Modal (Requirement #2) */}
      <Dialog open={isSopAssistantOpen} onOpenChange={setIsSopAssistantOpen}>
        <DialogContent className="max-w-2xl bg-white rounded-[36px] p-8 border border-slate-100 space-y-6">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-cyan-50 text-[#006875]">
                <PenTool size={20} />
              </div>
              <div>
                <DialogTitle className="text-2xl font-black text-[#001e40] tracking-tight">
                  SOP & Essay AI Co-Pilot
                </DialogTitle>
                <DialogDescription className="text-xs text-slate-500">
                  Paste your Statement of Purpose draft for real-time academic tone, structure, and university alignment feedback.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Statement of Purpose / Essay Draft
              </label>
              <textarea
                rows={6}
                value={sopDraft}
                onChange={(e) => setSopDraft(e.target.value)}
                placeholder="Paste your essay draft here... (e.g. My passion for Artificial Intelligence began during my undergraduate research project...)"
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-medium text-xs text-[#001e40] focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {sopFeedback && (
              <div className="p-4 bg-cyan-50/70 border border-cyan-100 rounded-2xl text-xs font-medium text-[#004f59] space-y-1">
                {sopFeedback}
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" onClick={() => setIsSopAssistantOpen(false)} className="h-11 px-5 text-xs font-bold rounded-xl">
              Close
            </Button>
            <Button
              onClick={handleAnalyzeSop}
              disabled={isAnalyzingSop || !sopDraft.trim()}
              className="h-11 px-6 bg-[#001e40] hover:bg-[#003366] text-white font-black text-xs rounded-xl gap-2 shadow-md"
            >
              {isAnalyzingSop ? (
                <>Analyzing...</>
              ) : (
                <>
                  <Sparkles size={16} className="text-[#00e3fd]" /> Analyze Draft
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function UniDeadlineCard({ name, deadline, progress, tasks }: { name: string; deadline: string; progress?: number; tasks?: React.ReactNode }) {
  return (
    <div className="bg-white p-7 rounded-[32px] border border-slate-100/90 shadow-sm space-y-4">
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-black text-[#001e40] tracking-tight text-base">{name}</h4>
          <p className="text-xs text-slate-400 font-bold mt-0.5">DEADLINE: {deadline}</p>
        </div>
        <Badge className="bg-[#00e3fd]/20 text-[#006875] border-none font-black text-xs">{tasks}</Badge>
      </div>
      <div className="space-y-2">
        <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-400">
          <span>Readiness Progress</span>
          <span className="text-[#001e40]">{progress}%</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1 }}
            className="h-full bg-[#001e40]"
          />
        </div>
      </div>
    </div>
  )
}
