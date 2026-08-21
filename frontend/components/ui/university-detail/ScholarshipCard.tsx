"use client"

import { DetailedScholarship } from "@/lib/university-detail-types"
import { Award, Calendar, CheckCircle2, Globe, Plus, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface ScholarshipSectionProps {
  scholarships: DetailedScholarship[]
  onAddToPlanner: (name: string) => void
}

export function ScholarshipSection({ scholarships, onAddToPlanner }: ScholarshipSectionProps) {
  return (
    <section id="scholarships" className="bg-white p-8 sm:p-10 rounded-[36px] border border-slate-100/90 shadow-sm space-y-8">
      <div>
        <h3 className="text-2xl font-black text-[#001e40] tracking-tight flex items-center gap-2">
          <Award className="text-emerald-600" size={26} /> Available Scholarships
        </h3>
        <p className="text-xs text-slate-500 font-medium mt-1">
          Explore tuition waiver options and research funding opportunities.
        </p>
      </div>

      {scholarships.length === 0 ? (
        <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-100 text-slate-500 text-xs font-bold space-y-2">
          <p>No specific institutional scholarships currently recorded for this university.</p>
          <p className="text-[11px] text-slate-400 font-normal">
            Check general Türkiye Scholarships (YTB) or contact university financial aid office.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {scholarships.map((sch) => (
            <div
              key={sch.id}
              className="p-6 rounded-2xl border border-slate-100 bg-white hover:border-emerald-200 hover:shadow-md transition-all space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <h4 className="font-black text-[#001e40] text-base leading-snug">
                      {sch.name}
                    </h4>
                    <Badge variant="outline" className="text-[10px] font-black uppercase border-emerald-200 text-emerald-700 bg-emerald-50">
                      {sch.level}
                    </Badge>
                  </div>

                  {sch.intl_available && (
                    <Badge className="bg-[#001e40] text-[#00e3fd] text-[9px] font-black uppercase px-2.5 py-1 rounded-full shrink-0 flex items-center gap-1">
                      <Globe size={11} /> Intl Eligible
                    </Badge>
                  )}
                </div>

                <div className="space-y-2 text-xs text-slate-600 font-medium">
                  <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-100 text-emerald-950">
                    <span className="font-black text-xs block text-emerald-900 mb-0.5">Coverage:</span>
                    <span className="font-bold text-xs">{sch.coverage}</span>
                  </div>

                  <div className="space-y-1">
                    <span className="font-black text-slate-400 text-[10px] uppercase tracking-wider block">Eligibility Criteria:</span>
                    <p className="text-slate-700 leading-relaxed text-xs">{sch.eligibility}</p>
                  </div>
                </div>
              </div>

              {/* Card Actions & Deadline */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
                  <Calendar size={13} className="text-slate-400" /> Deadline: {sch.deadline}
                </span>

                <Button
                  onClick={() => onAddToPlanner(sch.name)}
                  size="sm"
                  className="bg-[#001e40] hover:bg-[#003366] text-white font-bold text-xs rounded-xl h-9 px-4 gap-1.5 shadow-xs"
                >
                  <Plus size={14} /> Add to Planner
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Advisory Note */}
      <p className="text-[11px] text-slate-400 font-medium text-center italic">
        * Scholarship availability and terms are advisory and subject to change by the university administration.
      </p>
    </section>
  )
}
