"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Sidebar } from "@/components/sidebar"
import { NavigateFunction } from "@/lib/types"
import { getUniversityDetails, DetailedUniversity } from "@/lib/university-detail-types"
import { UniversityHero } from "@/components/ui/university-detail/UniversityHero"
import { UniversityStatsBar } from "@/components/ui/university-detail/UniversityStatsBar"
import { SectionTabs } from "@/components/ui/university-detail/SectionTabs"
import { MatchScoreCard } from "@/components/ui/university-detail/MatchScoreCard"
import { ProgramCardSection } from "@/components/ui/university-detail/ProgramCard"
import { AdmissionTimeline } from "@/components/ui/university-detail/AdmissionTimeline"
import { EligibilityCard } from "@/components/ui/university-detail/EligibilityCard"
import { ScholarshipSection } from "@/components/ui/university-detail/ScholarshipCard"
import { RequirementChecklist } from "@/components/ui/university-detail/RequirementChecklist"
import { StickyActionPanel } from "@/components/ui/university-detail/StickyActionPanel"

import {
  CheckCircle,
  Landmark,
  BookOpen,
  FlaskConical,
  Globe2,
  DollarSign,
  Building,
  MapPin,
  Bus,
  Sparkles,
  ArrowRight
} from "lucide-react"

export default function UniversityDetailsPage({
  id,
  onNavigate,
}: {
  id: string | null
  onNavigate?: NavigateFunction
}) {
  const [university, setUniversity] = useState<DetailedUniversity>(() => getUniversityDetails(id))
  const [saved, setSaved] = useState(false)
  const [actionNotice, setActionNotice] = useState<string | null>(null)

  useEffect(() => {
    setUniversity(getUniversityDetails(id))
  }, [id])

  const showNotice = (msg: string) => {
    setActionNotice(msg)
    setTimeout(() => setActionNotice(null), 3000)
  }

  const handleToggleSave = () => {
    setSaved(!saved)
    showNotice(saved ? `Removed ${university.name} from shortlist` : `Saved ${university.name} to your shortlist!`)
  }

  const handleAddToPlanner = () => {
    showNotice(`Added application timeline for ${university.name} to My Planner!`)
    if (onNavigate) {
      // Optional slight delay or immediate navigation if desired
    }
  }

  const handleStartApplication = () => {
    showNotice(`Started application journey for ${university.name}!`)
  }

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId)
    if (el) {
      const yOffset = -90
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({ top: y, behavior: "smooth" })
    }
  }

  return (
    <div className="flex min-h-screen bg-[#f7f9fb] selection:bg-cyan-100 selection:text-cyan-900">
      <Sidebar currentScreen="university-detail" onNavigate={onNavigate} />

      {/* Main Content Area */}
      <main className="flex-1 ml-64 min-h-screen relative flex flex-col justify-between">
        {/* Floating Toast Notification */}
        {actionNotice && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-10 z-50 bg-[#001e40] text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-[#00e3fd]/30 flex items-center gap-3 text-xs font-bold"
          >
            <CheckCircle size={18} className="text-[#00e3fd]" />
            <span>{actionNotice}</span>
          </motion.div>
        )}

        <div>
          {/* 1. Dynamic University Hero Header */}
          <UniversityHero
            university={university}
            onBack={() => onNavigate && onNavigate("universities")}
            onToggleSave={handleToggleSave}
            onAddToPlanner={handleAddToPlanner}
            onStartApplication={handleStartApplication}
            isSaved={saved}
          />

          {/* 2. Responsive Stats Bar */}
          <UniversityStatsBar university={university} />

          {/* 3. Sticky Tab Navigation */}
          <SectionTabs />

          {/* 4. Main Page Grid (Content + Sticky Action Panel) */}
          <div className="max-w-7xl mx-auto px-6 sm:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Main Content Column (8 cols on desktop) */}
            <div className="lg:col-span-8 space-y-10">
              {/* VIZYON AI Match Score Card */}
              <MatchScoreCard
                score={university.match_score}
                reasons={university.match_reasons}
              />

              {/* Overview Section */}
              <section id="overview" className="bg-white p-8 sm:p-10 rounded-[36px] border border-slate-100/90 shadow-sm space-y-8">
                <div>
                  <h3 className="text-2xl font-black text-[#001e40] tracking-tight flex items-center gap-2">
                    <Landmark className="text-blue-600" size={26} /> University Overview
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Key institutional facts, academic reputation, and global environment.
                  </p>
                </div>

                <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
                  <p>{university.description}</p>
                </div>

                {/* Structured Cards inside Overview */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                    <h4 className="font-black text-[#001e40] text-xs uppercase tracking-wider flex items-center gap-2">
                      <BookOpen size={16} className="text-blue-600" /> Academic Profile
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {university.academic_profile || "Information not available."}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                    <h4 className="font-black text-[#001e40] text-xs uppercase tracking-wider flex items-center gap-2">
                      <FlaskConical size={16} className="text-purple-600" /> Research Highlights
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {university.research_summary || "Information not available."}
                    </p>
                  </div>
                </div>

                {university.intl_student_info && (
                  <div className="p-5 rounded-2xl bg-cyan-50/50 border border-cyan-100 flex items-start gap-3">
                    <Globe2 size={18} className="text-cyan-700 shrink-0 mt-0.5" />
                    <div className="space-y-1 text-xs">
                      <h4 className="font-black text-[#001e40]">International Community</h4>
                      <p className="text-slate-600 leading-relaxed">{university.intl_student_info}</p>
                    </div>
                  </div>
                )}
              </section>

              {/* Programs Section */}
              <ProgramCardSection programs={university.programs} />

              {/* Admissions Section */}
              <AdmissionTimeline university={university} />

              {/* Eligibility Section */}
              <EligibilityCard university={university} />

              {/* Tuition & Costs Section */}
              <section id="tuition" className="bg-white p-8 sm:p-10 rounded-[36px] border border-slate-100/90 shadow-sm space-y-8">
                <div>
                  <h3 className="text-2xl font-black text-[#001e40] tracking-tight flex items-center gap-2">
                    <DollarSign className="text-teal-600" size={26} /> Tuition & Estimated Yearly Costs
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Financial breakdown based on published university fee structures.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Average Tuition</span>
                    <span className="text-lg font-black text-[#001e40]">{university.financials.tuition || "Not available"}</span>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Living Expenses</span>
                    <span className="text-lg font-black text-[#001e40]">{university.financials.living_cost || "Not available"}</span>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Housing & Dorms</span>
                    <span className="text-lg font-black text-[#001e40]">{university.financials.accommodation || "Not available"}</span>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Application Fee</span>
                    <span className="text-lg font-black text-[#001e40]">{university.financials.application_fee || "Not available"}</span>
                  </div>
                </div>
              </section>

              {/* Scholarships Section */}
              <ScholarshipSection
                scholarships={university.scholarships}
                onAddToPlanner={(name) => showNotice(`Added "${name}" deadline to your planner!`)}
              />

              {/* Campus Life Section */}
              <section id="campus" className="bg-white p-8 sm:p-10 rounded-[36px] border border-slate-100/90 shadow-sm space-y-8">
                <div>
                  <h3 className="text-2xl font-black text-[#001e40] tracking-tight flex items-center gap-2">
                    <Building className="text-indigo-600" size={26} /> Campus Life & Environment
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Discover campus facilities, student community, and local area details.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {university.campus_life.location_desc && (
                    <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                        <MapPin size={13} className="text-rose-500" /> Location Context
                      </span>
                      <p className="text-xs text-slate-700 leading-relaxed font-medium">
                        {university.campus_life.location_desc}
                      </p>
                    </div>
                  )}

                  {university.campus_life.accommodation && (
                    <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                        <Building size={13} className="text-indigo-500" /> Accommodation
                      </span>
                      <p className="text-xs text-slate-700 leading-relaxed font-medium">
                        {university.campus_life.accommodation}
                      </p>
                    </div>
                  )}
                </div>

                {university.campus_life.facilities && university.campus_life.facilities.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-black text-[#001e40] uppercase tracking-wider">Campus Facilities:</h4>
                    <div className="flex flex-wrap gap-2">
                      {university.campus_life.facilities.map((fac, idx) => (
                        <span key={idx} className="px-3.5 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200/60">
                          {fac}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </section>

              {/* Requirements Checklist Section */}
              <RequirementChecklist documents={university.required_documents} />
            </div>

            {/* Right Action Panel Column (4 cols on desktop sticky) */}
            <div className="lg:col-span-4">
              <StickyActionPanel
                university={university}
                onToggleSave={handleToggleSave}
                onAddToPlanner={handleAddToPlanner}
                onCheckEligibility={() => scrollToSection("eligibility")}
                onViewPrograms={() => scrollToSection("programs")}
                onStartApplication={handleStartApplication}
                isSaved={saved}
              />
            </div>
          </div>
        </div>

        {/* Brand Footer */}
        <footer className="w-full bg-[#001e40] text-white p-12 sm:p-16 mt-16 border-t border-white/10">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="space-y-3 text-center md:text-left">
              <h3 className="text-3xl font-black tracking-tighter">VIZYON</h3>
              <p className="text-white/50 text-xs">
                © 2026 VIZYON AI Admission Guidance System. All rights reserved.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-8 text-xs font-bold uppercase tracking-widest text-white/70">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">University Guidance</a>
              <a href="#" className="hover:text-white transition-colors">Support</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
