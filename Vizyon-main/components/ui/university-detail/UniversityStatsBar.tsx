"use client"

import { DetailedUniversity } from "@/lib/university-detail-types"
import { Award, Percent, Users, Globe2, DollarSign, Building2, MapPin, Languages } from "lucide-react"

interface UniversityStatsBarProps {
  university: DetailedUniversity
}

export function UniversityStatsBar({ university }: UniversityStatsBarProps) {
  const stats = [
    {
      label: "QS / Global Rank",
      value: university.qs_rank || "Not available",
      icon: <Award className="text-amber-500" size={18} />,
    },
    {
      label: "Acceptance Rate",
      value: university.acceptance_rate || "Not available",
      icon: <Percent className="text-emerald-500" size={18} />,
    },
    {
      label: "Total Students",
      value: university.total_students || "Not available",
      icon: <Users className="text-blue-500" size={18} />,
    },
    {
      label: "Intl. Students",
      value: university.intl_students || "Not available",
      icon: <Globe2 className="text-purple-500" size={18} />,
    },
    {
      label: "Avg Tuition",
      value: university.tuition_range || "Not available",
      icon: <DollarSign className="text-teal-500" size={18} />,
    },
    {
      label: "Institution Type",
      value: university.type || "Not available",
      icon: <Building2 className="text-indigo-500" size={18} />,
    },
    {
      label: "Location",
      value: university.location ? `${university.location}, ${university.country}` : "Not available",
      icon: <MapPin className="text-rose-500" size={18} />,
    },
    {
      label: "Language",
      value: university.language_of_instruction || "Not available",
      icon: <Languages className="text-cyan-500" size={18} />,
    },
  ]

  return (
    <div className="bg-white border-y border-slate-100 shadow-sm py-6 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center justify-center text-center p-3 rounded-2xl bg-slate-50/70 border border-slate-100/80 hover:bg-slate-50 transition-colors"
          >
            <div className="p-2 rounded-xl bg-white shadow-xs mb-2">{stat.icon}</div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-0.5">
              {stat.label}
            </span>
            <span className="text-sm font-black text-[#001e40] truncate max-w-full">
              {stat.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
