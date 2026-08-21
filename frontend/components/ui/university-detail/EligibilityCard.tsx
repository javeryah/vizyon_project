"use client"

import { DetailedUniversity } from "@/lib/university-detail-types"
import { ShieldAlert, CheckCircle2, AlertTriangle, HelpCircle, Info, Award, GraduationCap, Languages, FileText } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface EligibilityCardProps {
  university: DetailedUniversity
}

export function EligibilityCard({ university }: EligibilityCardProps) {
  const { eligibility } = university

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Eligible":
        return (
          <Badge className="bg-emerald-500 text-white font-black px-4 py-1.5 rounded-full text-xs gap-1.5 shadow-md">
            <CheckCircle2 size={14} /> Eligible
          </Badge>
        )
      case "Potentially Eligible":
        return (
          <Badge className="bg-amber-500 text-white font-black px-4 py-1.5 rounded-full text-xs gap-1.5 shadow-md">
            <AlertTriangle size={14} /> Potentially Eligible
          </Badge>
        )
      case "Requirements Missing":
        return (
          <Badge className="bg-rose-500 text-white font-black px-4 py-1.5 rounded-full text-xs gap-1.5 shadow-md">
            <ShieldAlert size={14} /> Requirements Missing
          </Badge>
        )
      default:
        return (
          <Badge className="bg-slate-400 text-white font-black px-4 py-1.5 rounded-full text-xs gap-1.5 shadow-md">
            <HelpCircle size={14} /> Not Enough Data
          </Badge>
        )
    }
  }

  return (
    <section id="eligibility" className="bg-white p-8 sm:p-10 rounded-[36px] border border-slate-100/90 shadow-sm space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-black text-[#001e40] tracking-tight flex items-center gap-2">
            <Award className="text-blue-600" size={26} /> Admission Eligibility
          </h3>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Review entry criteria and advisory assessment for your academic profile.
          </p>
        </div>

        {/* Assessment Badge */}
        <div className="shrink-0">
          {getStatusBadge(eligibility.advisory_status)}
        </div>
      </div>

      {/* Advisory Note Box */}
      <div className="p-5 rounded-2xl bg-blue-50/60 border border-blue-100 flex items-start gap-3">
        <Info size={18} className="text-blue-600 shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs">
          <p className="font-bold text-[#001e40]">
            VIZYON Advisory Assessment
          </p>
          <p className="text-slate-600 leading-relaxed">
            {eligibility.advisory_notes} This is an advisory assessment based on available university requirements and does not guarantee official university admission.
          </p>
        </div>
      </div>

      {/* Eligibility Requirements Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <GraduationCap size={13} className="text-blue-600" /> Minimum GPA Requirement
          </span>
          <p className="text-sm font-black text-[#001e40]">
            {eligibility.min_gpa || "Not available"}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Languages size={13} className="text-cyan-600" /> Language Requirement
          </span>
          <p className="text-sm font-black text-[#001e40]">
            {eligibility.language_req || "Not available"}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Award size={13} className="text-amber-600" /> Entrance Examinations
          </span>
          <p className="text-sm font-black text-[#001e40]">
            {eligibility.entrance_exam || "Not available"}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <FileText size={13} className="text-emerald-600" /> Degree Prerequisite
          </span>
          <p className="text-sm font-black text-[#001e40]">
            {eligibility.degree_req || "Not available"}
          </p>
        </div>
      </div>
    </section>
  )
}
