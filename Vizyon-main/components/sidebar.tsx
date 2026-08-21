"use client"

import { useState } from "react"
import {
  LayoutDashboard,
  FileText,
  BrainCircuit,
  GraduationCap,
  Calendar as CalendarIcon,
  HelpCircle,
  LogOut,
  User,
  Sparkles,
  Menu,
  X,
  Compass,
  PenTool,
} from "lucide-react"
import { NavigateFunction, ScreenType } from "@/lib/types"

interface SidebarProps {
  currentScreen?: ScreenType
  onNavigate?: NavigateFunction
}

export function Sidebar({ currentScreen, onNavigate }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNav = (screen: ScreenType | "#") => {
    if (screen !== "#" && onNavigate) {
      onNavigate(screen)
    }
    setMobileOpen(false)
  }

  return (
    <>
      {/* Mobile Menu Toggle Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-3 bg-[#001e40] text-white rounded-2xl shadow-xl flex items-center justify-center focus:outline-none"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed left-0 top-0 h-full w-64 bg-white/90 backdrop-blur-2xl border-r border-slate-200/80 z-40 flex flex-col p-6 shadow-sm transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand Header */}
        <div
          className="mb-8 px-2 cursor-pointer group flex items-center justify-between"
          onClick={() => handleNav("landing")}
        >
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black text-[#001e40] tracking-tighter group-hover:text-blue-600 transition-colors">
                VIZYON
              </h1>
              <span className="bg-[#00e3fd] text-[#001f24] text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest">
                AI
              </span>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">
              Academic Portal
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1 overflow-y-auto pr-1">
          <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
            Main Navigation
          </p>

          <SidebarLink
            icon={<LayoutDashboard size={18} />}
            label="Dashboard"
            screen="dashboard"
            active={currentScreen === "dashboard"}
            onNavigate={handleNav}
          />

          <SidebarLink
            icon={<GraduationCap size={18} />}
            label="Universities"
            screen="universities"
            active={currentScreen === "universities" || currentScreen === "university-detail"}
            onNavigate={handleNav}
          />

          <SidebarLink
            icon={<BrainCircuit size={18} />}
            label="Scholarships"
            screen="scholarships"
            active={currentScreen === "scholarships"}
            onNavigate={handleNav}
          />

          <SidebarLink
            icon={<CalendarIcon size={18} />}
            label="My Planner"
            screen="planner"
            active={currentScreen === "planner"}
            onNavigate={handleNav}
          />

          <SidebarLink
            icon={<FileText size={18} />}
            label="Applications & Journey"
            screen="progress"
            active={currentScreen === "progress"}
            onNavigate={handleNav}
          />

          <div className="pt-4 mt-4 border-t border-slate-100">
            <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
              Account & Profile
            </p>

            <SidebarLink
              icon={<User size={18} />}
              label="Student Profile"
              screen="profile"
              active={currentScreen === "profile"}
              onNavigate={handleNav}
            />

            <SidebarLink
              icon={<Sparkles size={18} className="text-[#006875]" />}
              label="AI Profiling Wizard"
              screen="profiling"
              active={currentScreen === "profiling"}
              onNavigate={handleNav}
            />
          </div>
        </nav>

        {/* Bottom Footer Actions */}
        <div className="mt-auto pt-4 border-t border-slate-100 space-y-1">
          <SidebarLink
            icon={<HelpCircle size={18} />}
            label="Help & Guidance"
            screen="#"
            onNavigate={() => {}}
          />
          <SidebarLink
            icon={<LogOut size={18} className="text-rose-500" />}
            label="Sign Out"
            screen="landing"
            onNavigate={handleNav}
          />
        </div>
      </aside>
    </>
  )
}

function SidebarLink({
  icon,
  label,
  screen,
  active,
  onNavigate,
}: {
  icon: React.ReactNode
  label: string
  screen: ScreenType | "#"
  active?: boolean
  onNavigate: (screen: ScreenType | "#") => void
}) {
  return (
    <button
      onClick={() => onNavigate(screen)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all relative group ${
        active
          ? "bg-[#001e40] text-white shadow-lg shadow-blue-950/20"
          : "text-slate-500 hover:bg-slate-50 hover:text-[#001e40]"
      }`}
    >
      <span className={active ? "text-[#00e3fd]" : "text-slate-400 group-hover:text-[#001e40]"}>
        {icon}
      </span>
      <span>{label}</span>

      {active && (
        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#00e3fd] shadow-[0_0_8px_#00e3fd]" />
      )}
    </button>
  )
}
