"use client"

import { DetailedUniversity } from "@/lib/university-detail-types"
import { Calendar, CheckCircle2, Clock, DollarSign, FileCheck, ArrowRight, AlarmClock } from "lucide-react"

interface AdmissionTimelineProps {
  university: DetailedUniversity
}

export function AdmissionTimeline({ university }: AdmissionTimelineProps) {
  return (
    <section id="admissions" className="bg-white p-8 sm:p-10 rounded-[36px] border border-slate-100/90 shadow-sm space-y-10">
      <div>
        <h3 className="text-2xl font-black text-[#001e40] tracking-tight flex items-center gap-2">
          <Calendar className="text-blue-600" size={26} /> Admissions & Application Flow
        </h3>
        <p className="text-xs text-slate-500 font-medium mt-1">
          Step-by-step roadmap to prepare and submit your application to {university.name}.
        </p>
      </div>

      {/* 5-Step Timeline Grid */}
      <div className="space-y-4">
        <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">
          Admission Process Timeline
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {university.admission_steps.map((step, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col justify-between space-y-3 relative group hover:bg-blue-50/40 hover:border-blue-200 transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black text-[#001e40] group-hover:text-blue-600 transition-colors">
                  {step.step}
                </span>
                <CheckCircle2 size={16} className="text-slate-300 group-hover:text-blue-600 transition-colors" />
              </div>

              <div>
                <h5 className="font-black text-[#001e40] text-xs mb-1">
                  {step.title}
                </h5>
                <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Admissions Meta Grid: Fee, Decision Timeline, Deadlines */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
        {/* Deadlines Box */}
        <div className="p-6 rounded-2xl bg-slate-50/80 border border-slate-100 space-y-4">
          <h4 className="text-xs font-black text-[#001e40] uppercase tracking-wider flex items-center gap-2">
            <AlarmClock size={16} className="text-rose-500" /> Key Admission Deadlines
          </h4>
          <div className="space-y-3">
            {university.admission_deadlines.length === 0 ? (
              <p className="text-xs text-slate-400 font-medium">No deadlines specified.</p>
            ) : (
              university.admission_deadlines.map((dl, idx) => (
                <div key={idx} className="flex items-center gap-4 bg-white p-3 rounded-xl border border-slate-100">
                  <div className="w-12 h-12 bg-slate-100 rounded-xl flex flex-col items-center justify-center shrink-0">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{dl.month}</span>
                    <span className="text-base font-black text-[#001e40]">{dl.day}</span>
                  </div>
                  <div>
                    <p className="font-bold text-[#001e40] text-xs">{dl.title}</p>
                    <p className={`text-[10px] font-black uppercase mt-0.5 ${dl.urgent ? "text-rose-600" : "text-slate-400"}`}>
                      {dl.status}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Application Details Box */}
        <div className="p-6 rounded-2xl bg-slate-50/80 border border-slate-100 space-y-4 flex flex-col justify-between">
          <h4 className="text-xs font-black text-[#001e40] uppercase tracking-wider flex items-center gap-2">
            <FileCheck size={16} className="text-blue-600" /> Application Details
          </h4>
          <div className="space-y-3 text-xs font-bold text-slate-700">
            <div className="flex justify-between p-3 rounded-xl bg-white border border-slate-100">
              <span className="text-slate-400 font-black">Application Fee:</span>
              <span className="text-[#001e40] font-black">{university.application_fee || "Not available"}</span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-white border border-slate-100">
              <span className="text-slate-400 font-black">Decision Timeline:</span>
              <span className="text-[#001e40] font-black">{university.decision_timeline || "Not available"}</span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-white border border-slate-100">
              <span className="text-slate-400 font-black">Instruction Language:</span>
              <span className="text-[#001e40] font-black">{university.language_of_instruction || "Not available"}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
