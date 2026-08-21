"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Globe, Bookmark, Calendar, Rocket, ArrowLeft, ShieldCheck, ExternalLink } from "lucide-react"
import { motion } from "framer-motion"
import { DetailedUniversity } from "@/lib/university-detail-types"

interface UniversityHeroProps {
  university: DetailedUniversity
  onBack: () => void
  onToggleSave: () => void
  onAddToPlanner: () => void
  onStartApplication: () => void
  isSaved: boolean
}

export function UniversityHero({
  university,
  onBack,
  onToggleSave,
  onAddToPlanner,
  onStartApplication,
  isSaved,
}: UniversityHeroProps) {
  return (
    <section className="relative min-h-[480px] w-full overflow-hidden bg-[#001e40]">
      {/* Background Image with Gradient Mask */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          src={university.image_url}
          alt={university.name}
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#001e40] via-[#001e40]/70 to-[#001e40]/40" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-8 pb-12 flex flex-col justify-between h-full space-y-8">
        {/* Navigation & Badges Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Button
            variant="outline"
            onClick={onBack}
            className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border-white/20 rounded-2xl h-11 px-5 font-bold text-xs gap-2 transition-all"
          >
            <ArrowLeft size={16} /> Back to Universities
          </Button>

          <div className="flex items-center gap-3">
            <Badge className="bg-[#00e3fd]/20 border border-[#00e3fd]/40 text-[#00e3fd] font-bold px-4 py-1.5 rounded-full text-xs gap-1.5 backdrop-blur-md">
              <ShieldCheck size={14} className="text-[#00e3fd]" /> VIZYON VERIFIED DATA
            </Badge>
            {university.national_rank && (
              <Badge className="bg-[#00e3fd] text-[#001f24] font-black px-4 py-1.5 rounded-full shadow-lg text-xs">
                {university.national_rank}
              </Badge>
            )}
          </div>
        </div>

        {/* University Main Meta & Title Header */}
        <div className="space-y-6 max-w-4xl">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-white/80">
            <Badge variant="outline" className="bg-white/10 backdrop-blur-md text-white border-white/20 font-bold px-3.5 py-1 rounded-full flex items-center gap-1.5">
              <MapPin size={13} className="text-[#00e3fd]" />
              {university.location}, {university.country}
            </Badge>
            <Badge variant="outline" className="bg-white/10 backdrop-blur-md text-cyan-200 border-white/20 font-bold px-3.5 py-1 rounded-full uppercase tracking-wider">
              {university.type} University
            </Badge>

            {university.website && (
              <a
                href={university.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#00e3fd] hover:underline font-bold bg-white/5 px-3 py-1 rounded-full border border-white/10"
              >
                <Globe size={13} /> Official Website <ExternalLink size={11} />
              </a>
            )}
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
              {university.name}
            </h1>
            <p className="text-white/85 text-base sm:text-lg leading-relaxed max-w-3xl font-medium">
              {university.description}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <Button
              onClick={onToggleSave}
              className={`h-12 px-6 rounded-2xl font-bold text-xs shadow-xl flex items-center gap-2 transition-all ${
                isSaved
                  ? "bg-amber-400 text-amber-950 hover:bg-amber-300"
                  : "bg-[#00e3fd] text-[#001f24] hover:bg-[#66efff]"
              }`}
            >
              <Bookmark size={18} className={isSaved ? "fill-current" : ""} />
              {isSaved ? "Saved to Shortlist" : "Save to Shortlist"}
            </Button>

            <Button
              onClick={onAddToPlanner}
              variant="outline"
              className="h-12 px-6 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border-white/25 rounded-2xl font-bold text-xs gap-2 transition-all"
            >
              <Calendar size={18} className="text-[#00e3fd]" />
              Add to My Planner
            </Button>

            <Button
              onClick={onStartApplication}
              className="h-12 px-6 bg-white text-[#001e40] hover:bg-slate-100 rounded-2xl font-bold text-xs gap-2 shadow-lg transition-all"
            >
              <Rocket size={18} className="text-blue-600" />
              Start Application Journey
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
