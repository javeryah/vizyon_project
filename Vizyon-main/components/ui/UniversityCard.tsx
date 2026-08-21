"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Star, ChevronRight, Bookmark, Calendar, Award } from "lucide-react"

export interface UniversityCardData {
  id: string
  name?: string
  location?: string
  type?: string
  ranking?: string | number
  match?: string | number
  programs?: string[]
  tuition?: string
  image_url?: string
  scholarship?: boolean
  featured?: boolean
}

interface UniversityCardProps {
  university: UniversityCardData
  onViewDetails?: (id: string) => void
  onSave?: (uni: UniversityCardData) => void
  onAddToPlanner?: (uni: UniversityCardData) => void
  isSaved?: boolean
}

export function UniversityCard({
  university,
  onViewDetails,
  onSave,
  onAddToPlanner,
  isSaved = false,
}: UniversityCardProps) {
  const {
    id,
    name = "Unnamed University",
    location = "Turkey",
    type = "University",
    ranking = "Top Institution",
    match,
    programs = [],
    tuition,
    image_url,
    scholarship = false,
    featured = false,
  } = university

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className={`group bg-white rounded-[32px] border overflow-hidden flex flex-col justify-between transition-all duration-300 ${
        featured
          ? "border-[#00e3fd]/50 shadow-lg shadow-cyan-100/40 hover:shadow-2xl hover:shadow-cyan-100/70"
          : "border-slate-100/80 shadow-sm hover:shadow-xl hover:border-slate-200"
      }`}
    >
      {/* Top Banner & Media */}
      <div>
        <div className="h-44 relative overflow-hidden bg-slate-100">
          <img
            src={image_url || "/placeholder-university.jpg"}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            onError={(e) => {
              ;(e.target as HTMLImageElement).src =
                "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=800&auto=format&fit=crop"
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#001e40]/70 via-[#001e40]/20 to-transparent" />

          {/* Top Badges */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
            {featured && (
              <span className="bg-[#00e3fd] text-[#001f24] text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-1 shadow-md">
                <Star size={10} className="fill-current" /> Top Fit
              </span>
            )}
            {scholarship && (
              <span className="bg-emerald-400 text-emerald-950 text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-md">
                Scholarship
              </span>
            )}
          </div>

          {/* AI Match Badge */}
          {match && (
            <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-[#001e40] shadow-md border border-white/50 flex items-center gap-1">
              <Award size={12} className="text-[#006875]" />
              <span>{match} MATCH</span>
            </div>
          )}

          {/* Location Overlay */}
          <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white/90">
            <MapPin size={13} className="text-[#00e3fd]" />
            <span className="text-xs font-bold">{location}</span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 space-y-4">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-black text-[#001e40] text-lg leading-tight tracking-tight group-hover:text-blue-600 transition-colors">
                {name}
              </h3>
              <Badge variant="outline" className="shrink-0 text-[9px] font-black uppercase tracking-widest border-slate-100 text-slate-400 rounded-full px-2.5">
                {type}
              </Badge>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
              {ranking}
            </p>
          </div>

          {/* Program Chips */}
          <div className="flex flex-wrap gap-1.5">
            {programs.slice(0, 3).map((prog, idx) => (
              <span key={idx} className="text-[10px] font-bold bg-slate-50 text-slate-600 px-2.5 py-1 rounded-lg border border-slate-100/50">
                {prog}
              </span>
            ))}
            {programs.length > 3 && (
              <span className="text-[10px] font-bold bg-slate-50 text-slate-400 px-2 py-1 rounded-lg">
                +{programs.length - 3} more
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="px-6 pb-6 pt-2 border-t border-slate-50 flex items-center justify-between gap-2 mt-auto">
        <div>
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Avg Tuition</p>
          <p className="text-sm font-black text-[#006875]">{tuition || "Contact Univ"}</p>
        </div>

        <div className="flex items-center gap-2">
          {onSave && (
            <Button
              variant="outline"
              size="icon"
              onClick={() => onSave(university)}
              className={`h-10 w-10 rounded-xl border-slate-200 transition-colors ${
                isSaved ? "bg-amber-50 text-amber-600 border-amber-200" : "hover:bg-slate-50 text-slate-500"
              }`}
              title={isSaved ? "Saved" : "Save to shortlist"}
            >
              <Bookmark size={16} className={isSaved ? "fill-current" : ""} />
            </Button>
          )}

          {onAddToPlanner && (
            <Button
              variant="outline"
              size="icon"
              onClick={() => onAddToPlanner(university)}
              className="h-10 w-10 rounded-xl border-slate-200 hover:bg-slate-50 text-slate-500"
              title="Add to planner"
            >
              <Calendar size={16} />
            </Button>
          )}

          <Button
            onClick={() => onViewDetails && onViewDetails(id)}
            className="h-10 px-4 bg-[#001e40] hover:bg-[#003366] text-white rounded-xl font-black text-xs shadow-md gap-1 active:scale-95 transition-all"
          >
            View <ChevronRight size={14} />
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
