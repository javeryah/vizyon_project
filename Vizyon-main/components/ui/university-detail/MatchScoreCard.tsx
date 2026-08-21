"use client"

import { motion } from "framer-motion"
import { BrainCircuit, CheckCircle2, Sparkles, Info } from "lucide-react"

interface MatchScoreCardProps {
  score?: number
  reasons?: string[]
}

export function MatchScoreCard({ score = 92, reasons }: MatchScoreCardProps) {
  const defaultReasons = [
    "Academic GPA aligns with university benchmark standards",
    "Program focus matches your target field of study",
    "English language requirements satisfied by current profile",
    "Budget and scholarship preferences compatible",
    "Eligible for international direct entry status"
  ]

  const displayReasons = reasons && reasons.length > 0 ? reasons : defaultReasons

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#001e40] p-8 rounded-[36px] text-white relative overflow-hidden shadow-2xl space-y-6 border border-white/10"
    >
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-[#00e3fd]/20 blur-[70px] rounded-full -mr-16 -mt-16 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-600/20 blur-[60px] rounded-full -ml-12 -mb-12 pointer-events-none" />

      {/* Card Header */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-[#00e3fd]/10 text-[#00e3fd] border border-[#00e3fd]/20">
            <BrainCircuit size={20} />
          </div>
          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#00e3fd]">
              VIZYON FIT SCORE
            </h3>
            <p className="text-[11px] text-slate-300 font-medium flex items-center gap-1 mt-0.5">
              <Sparkles size={11} className="text-[#00e3fd]" /> AI-assisted match estimate (Advisory)
            </p>
          </div>
        </div>
      </div>

      {/* Main Circular Score & Assessment */}
      <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
        {/* Animated Gauge */}
        <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="56" cy="56" r="46" stroke="rgba(255,255,255,0.12)" strokeWidth="8" fill="transparent" />
            <motion.circle
              initial={{ strokeDashoffset: 289 }}
              animate={{ strokeDashoffset: 289 - (289 * score) / 100 }}
              transition={{ duration: 1.6, ease: "easeOut" }}
              cx="56"
              cy="56"
              r="46"
              stroke="#00e3fd"
              strokeWidth="8"
              strokeDasharray="289"
              fill="transparent"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-black text-3xl text-white tracking-tight">{score}%</span>
            <span className="text-[9px] font-bold uppercase tracking-wider text-[#00e3fd]">Match</span>
          </div>
        </div>

        {/* Advisory Note */}
        <div className="space-y-2 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00e3fd]/15 border border-[#00e3fd]/30 text-[#00e3fd] text-xs font-black">
            <span>High Compatibility</span>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed font-normal">
            Calculated by evaluating your academic profile, preferred major, budget tolerance, and English proficiency against this university&apos;s published entrance parameters.
          </p>
        </div>
      </div>

      {/* Match Drivers Checklist */}
      <div className="relative z-10 space-y-3">
        <h4 className="text-xs font-black uppercase tracking-wider text-slate-300">
          Match Factors Breakdown:
        </h4>
        <div className="grid grid-cols-1 gap-2.5">
          {displayReasons.map((reason, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-200">
              <CheckCircle2 size={16} className="text-[#00e3fd] shrink-0 mt-0.5" />
              <span className="font-medium leading-tight">{reason}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Advisory Disclaimer Footer */}
      <div className="relative z-10 pt-2 border-t border-white/10 flex items-center gap-2 text-[10px] text-slate-400 font-medium">
        <Info size={12} className="shrink-0 text-slate-400" />
        <span>Advisory fit estimate generated for decision guidance. Final admission decisions rest solely with the university admissions board.</span>
      </div>
    </motion.div>
  )
}
