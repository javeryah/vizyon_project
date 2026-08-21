"use client"

import { Button } from "@/components/ui/button"
import { Bookmark, Calendar, CheckCircle2, Rocket, Award, GraduationCap, AlarmClock, ChevronRight } from "lucide-react"
import { DetailedUniversity } from "@/lib/university-detail-types"

interface StickyActionPanelProps {
  university: DetailedUniversity
  onToggleSave: () => void
  onAddToPlanner: () => void
  onCheckEligibility: () => void
  onViewPrograms: () => void
  onStartApplication: () => void
  isSaved: boolean
}

export function StickyActionPanel({
  university,
  onToggleSave,
  onAddToPlanner,
  onCheckEligibility,
  onViewPrograms,
  onStartApplication,
  isSaved,
}: StickyActionPanelProps) {
  return (
    <div className="space-y-6 lg:sticky lg:top-24">
      {/* Fit Score Mini Card */}
      <div className="bg-[#001e40] p-6 rounded-[32px] text-white shadow-xl space-y-4 border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-28 h-28 bg-[#00e3fd]/20 blur-[50px] rounded-full -mr-10 -mt-10" />

        <div className="relative z-10 flex items-center justify-between">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#00e3fd]">
            VIZYON FIT SCORE
          </span>
          <span className="bg-[#00e3fd]/20 border border-[#00e3fd]/40 text-[#00e3fd] text-[10px] font-black px-2.5 py-0.5 rounded-full">
            ADVISORY
          </span>
        </div>

        <div className="relative z-10 flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex flex-col items-center justify-center shrink-0">
            <span className="text-2xl font-black text-[#00e3fd]">
              {university.match_score || 85}%
            </span>
          </div>
          <div>
            <h4 className="font-black text-sm text-white">Strong Fit Match</h4>
            <p className="text-[11px] text-slate-300 font-medium leading-snug mt-0.5">
              Based on your GPA, test scores, and program choice.
            </p>
          </div>
        </div>
      </div>

      {/* Main Action Buttons Card */}
      <div className="bg-white p-6 rounded-[32px] border border-slate-100/90 shadow-lg space-y-3">
        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">
          Take Action
        </h4>

        <Button
          onClick={onStartApplication}
          className="w-full h-13 bg-[#001e40] hover:bg-[#003366] text-white rounded-2xl font-black text-xs gap-3 shadow-md active:scale-95 transition-all"
        >
          <Rocket size={17} className="text-[#00e3fd]" />
          Start Application Journey
        </Button>

        <Button
          onClick={onToggleSave}
          variant="outline"
          className={`w-full h-12 rounded-2xl font-bold text-xs gap-2.5 transition-all ${
            isSaved
              ? "bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100"
              : "border-slate-200 bg-slate-50/50 hover:bg-slate-100 text-slate-700"
          }`}
        >
          <Bookmark size={17} className={isSaved ? "fill-amber-500 text-amber-500" : "text-slate-500"} />
          {isSaved ? "Saved to Shortlist" : "Save to Shortlist"}
        </Button>

        <Button
          onClick={onAddToPlanner}
          variant="outline"
          className="w-full h-12 border-slate-200 bg-slate-50/50 hover:bg-slate-100 text-slate-700 rounded-2xl font-bold text-xs gap-2.5 transition-all"
        >
          <Calendar size={17} className="text-blue-600" />
          Add to My Planner
        </Button>

        <div className="pt-2 grid grid-cols-2 gap-2">
          <Button
            onClick={onCheckEligibility}
            variant="outline"
            className="h-10 border-slate-200 text-slate-700 rounded-xl font-bold text-[11px] hover:bg-slate-50"
          >
            Check Eligibility
          </Button>

          <Button
            onClick={onViewPrograms}
            variant="outline"
            className="h-10 border-slate-200 text-slate-700 rounded-xl font-bold text-[11px] hover:bg-slate-50"
          >
            View Programs
          </Button>
        </div>
      </div>

      {/* Deadlines Quick Snippet */}
      <div className="bg-white p-6 rounded-[32px] border border-slate-100/90 shadow-sm space-y-4">
        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center justify-between">
          <span>Key Deadlines</span>
          <AlarmClock size={14} className="text-rose-500" />
        </h4>

        <div className="space-y-3">
          {university.admission_deadlines.slice(0, 2).map((dl, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="w-11 h-11 bg-slate-50 rounded-xl flex flex-col items-center justify-center border border-slate-100 shrink-0">
                <span className="text-[8px] font-black text-slate-400 uppercase">{dl.month}</span>
                <span className="text-sm font-black text-[#001e40]">{dl.day}</span>
              </div>
              <div className="min-w-0">
                <p className="font-bold text-[#001e40] text-xs truncate">{dl.title}</p>
                <p className="text-[10px] font-bold text-slate-400 truncate">{dl.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
