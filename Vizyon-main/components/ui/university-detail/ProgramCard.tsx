"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Search, GraduationCap, Clock, Languages, DollarSign, Calendar, ExternalLink, Filter, BookOpen } from "lucide-react"
import { DetailedProgram } from "@/lib/university-detail-types"

interface ProgramCardProps {
  programs: DetailedProgram[]
}

export function ProgramCardSection({ programs }: ProgramCardProps) {
  const [search, setSearch] = useState("")
  const [degreeFilter, setDegreeFilter] = useState("all")

  const degrees = ["all", "Bachelor's", "Master's", "PhD"]

  const filteredPrograms = programs.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.department.toLowerCase().includes(search.toLowerCase()) ||
      p.language.toLowerCase().includes(search.toLowerCase())

    const matchDegree =
      degreeFilter === "all" || p.level.toLowerCase().includes(degreeFilter.toLowerCase())

    return matchSearch && matchDegree
  })

  return (
    <section id="programs" className="bg-white p-8 sm:p-10 rounded-[36px] border border-slate-100/90 shadow-sm space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-black text-[#001e40] tracking-tight flex items-center gap-2">
            <GraduationCap className="text-blue-600" size={26} /> Academic Programs
          </h3>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Explore English & Turkish degree programs offered by this institution.
          </p>
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-72">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-10 pl-10 bg-slate-50 border-slate-200 rounded-xl text-xs font-bold"
            placeholder="Search programs or fields..."
          />
        </div>
      </div>

      {/* Degree Filters */}
      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
        <span className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-1 mr-2">
          <Filter size={13} /> Filter Degree:
        </span>
        {degrees.map((deg) => (
          <button
            key={deg}
            onClick={() => setDegreeFilter(deg)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold capitalize transition-all ${
              degreeFilter === deg
                ? "bg-[#001e40] text-white shadow-sm"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {deg === "all" ? "All Degrees" : deg}
          </button>
        ))}
      </div>

      {/* Programs List */}
      <div className="space-y-4">
        {filteredPrograms.length === 0 ? (
          <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-100 text-slate-500 text-xs font-bold">
            No programs match your search filters.
          </div>
        ) : (
          filteredPrograms.map((program) => (
            <div
              key={program.id}
              className="p-6 rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-md bg-white transition-all space-y-4 group"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h4 className="font-black text-[#001e40] text-base group-hover:text-blue-600 transition-colors">
                      {program.name}
                    </h4>
                    <Badge variant="outline" className="text-[10px] font-black uppercase tracking-wider border-blue-200 text-blue-700 bg-blue-50/50">
                      {program.level}
                    </Badge>
                  </div>
                  <p className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                    <BookOpen size={13} className="text-slate-400" />
                    {program.department}
                  </p>
                </div>

                {program.link && (
                  <a
                    href={program.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0"
                  >
                    <Button variant="outline" size="sm" className="h-9 px-4 rounded-xl border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 gap-1">
                      Program Info <ExternalLink size={12} />
                    </Button>
                  </a>
                )}
              </div>

              {/* Program Meta Chips */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-100/80 text-xs font-bold text-slate-600">
                <div className="flex items-center gap-2">
                  <Languages size={14} className="text-cyan-600" />
                  <span>{program.language}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-indigo-600" />
                  <span>{program.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign size={14} className="text-emerald-600" />
                  <span>{program.tuition}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="text-rose-500" />
                  <span>Deadline: {program.deadline}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  )
}
