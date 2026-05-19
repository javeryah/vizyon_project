"use client"

import { LayoutDashboard, FileText, BrainCircuit, GraduationCap, Calendar as CalendarIcon, HelpCircle, LogOut, User } from "lucide-react"
import { NavigateFunction, ScreenType } from "@/lib/types"

export function Sidebar({ currentScreen, onNavigate }: { currentScreen?: ScreenType, onNavigate?: NavigateFunction }) {
  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-white/80 backdrop-blur-xl border-r border-slate-200 z-40 flex flex-col p-6 shadow-sm">
      <div className="mb-10 px-2 cursor-pointer" onClick={() => onNavigate && onNavigate("landing")}>
        <h1 className="text-2xl font-black text-[#001e40] tracking-tighter">VIZYON AI</h1>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Academic Portal</p>
      </div>
      
      <nav className="flex-1 space-y-1">
        <SidebarLink icon={<LayoutDashboard size={20} />} label="Dashboard" screen="dashboard" active={currentScreen === "dashboard"} onNavigate={onNavigate} />
        <SidebarLink icon={<FileText size={20} />} label="Applications" screen="progress" active={currentScreen === "progress"} onNavigate={onNavigate} />
        <SidebarLink icon={<BrainCircuit size={20} />} label="Scholarships" screen="scholarships" active={currentScreen === "scholarships"} onNavigate={onNavigate} />
        <SidebarLink icon={<GraduationCap size={20} />} label="Universities" screen="universities" active={currentScreen === "universities" || currentScreen === "university-detail"} onNavigate={onNavigate} />
        <SidebarLink icon={<CalendarIcon size={20} />} label="My Planner" screen="planner" active={currentScreen === "planner"} onNavigate={onNavigate} />
      </nav>

      <div className="mt-auto pt-6 border-t border-slate-100 space-y-1">
        <SidebarLink icon={<User size={20} />} label="Profile" screen="profile" active={currentScreen === "profile"} onNavigate={onNavigate} />
        <SidebarLink icon={<HelpCircle size={20} />} label="Help Center" screen="#" onNavigate={() => {}} />
        <SidebarLink icon={<LogOut size={20} />} label="Sign Out" screen="landing" onNavigate={onNavigate} />
      </div>
    </aside>
  )
}

function SidebarLink({ icon, label, screen, active, onNavigate }: { icon: React.ReactNode, label: string, screen: ScreenType | '#', active?: boolean, onNavigate?: NavigateFunction }) {
  return (
    <button
      onClick={() => onNavigate && screen !== '#' && onNavigate(screen)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
        active
          ? "bg-[#001e40] text-white shadow-xl shadow-blue-900/20"
          : "text-slate-400 hover:bg-slate-50 hover:text-[#001e40]"
      }`}>
      {icon}
      {label}
    </button>
  )
}
