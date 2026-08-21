"use client"

import { useState } from "react"
import { UniversityRequirementItem } from "@/lib/university-detail-types"
import { FileText, CheckSquare, Square } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

interface RequirementChecklistProps {
  documents: UniversityRequirementItem[]
}

export function RequirementChecklist({ documents }: RequirementChecklistProps) {
  const [completedIds, setCompletedIds] = useState<string[]>([])

  const toggleItem = (id: string) => {
    if (completedIds.includes(id)) {
      setCompletedIds((prev) => prev.filter((item) => item !== id))
    } else {
      setCompletedIds((prev) => [...prev, id])
    }
  }

  const completedCount = completedIds.length
  const totalCount = documents.length
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  return (
    <section id="requirements" className="bg-white p-8 sm:p-10 rounded-[36px] border border-slate-100/90 shadow-sm space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-black text-[#001e40] tracking-tight flex items-center gap-2">
            <FileText className="text-blue-600" size={26} /> Application Document Checklist
          </h3>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Track your required application dossier and mark completed documents.
          </p>
        </div>

        {/* Readiness Bar */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 w-full sm:w-64 space-y-2">
          <div className="flex justify-between items-center text-xs font-black">
            <span className="text-slate-500">Document Readiness:</span>
            <span className="text-[#001e40]">{percentage}%</span>
          </div>
          <Progress value={percentage} className="h-2.5 bg-slate-200" />
          <p className="text-[10px] text-slate-400 font-bold text-right">
            {completedCount} of {totalCount} items completed
          </p>
        </div>
      </div>

      {/* Checklist Grid */}
      <div className="grid grid-cols-1 gap-3">
        {documents.map((doc) => {
          const isDone = completedIds.includes(doc.id)
          return (
            <div
              key={doc.id}
              onClick={() => toggleItem(doc.id)}
              className={`p-4 sm:p-5 rounded-2xl border cursor-pointer transition-all flex items-start justify-between gap-4 ${
                isDone
                  ? "bg-emerald-50/40 border-emerald-200/80"
                  : "bg-white border-slate-100 hover:border-slate-300"
              }`}
            >
              <div className="flex items-start gap-3.5">
                <button type="button" className="mt-0.5 text-slate-400 hover:text-blue-[#001e40] transition-colors">
                  {isDone ? (
                    <CheckSquare size={22} className="text-emerald-600" />
                  ) : (
                    <Square size={22} className="text-slate-300" />
                  )}
                </button>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`font-black text-sm ${isDone ? "text-emerald-950 line-through" : "text-[#001e40]"}`}>
                      {doc.name}
                    </span>
                    {doc.required && (
                      <Badge className="bg-rose-100 text-rose-700 text-[9px] font-black uppercase px-2 py-0.5 rounded-full border border-rose-200">
                        Mandatory
                      </Badge>
                    )}
                  </div>
                  {doc.description && (
                    <p className="text-xs text-slate-500 font-medium">
                      {doc.description}
                    </p>
                  )}
                </div>
              </div>

              <span className={`text-xs font-bold shrink-0 ${isDone ? "text-emerald-700 font-black" : "text-slate-400"}`}>
                {isDone ? "Completed" : "Pending"}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
