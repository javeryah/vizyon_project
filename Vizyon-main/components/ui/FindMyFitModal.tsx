"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sparkles, GraduationCap, MapPin, DollarSign, Target, CheckCircle2, ChevronRight, ChevronLeft, Search, Bookmark, ExternalLink } from "lucide-react"

import { UniversityCardData } from "@/components/ui/UniversityCard"

interface FindMyFitModalProps {
  isOpen: boolean
  onClose: () => void
  onSelectUniversity?: (universityId: string) => void
  onSaveToPlanner?: (uni: UniversityCardData) => void
}

const POPULAR_FIELDS = [
  "Computer Engineering",
  "Software Engineering",
  "Data Science & AI",
  "Medicine & Health",
  "Business & Management",
  "Economics & Finance",
  "Architecture & Design",
  "Electrical Engineering",
  "Psychology",
  "International Relations",
]

const TURKISH_CITIES = ["Istanbul", "Ankara", "Izmir", "Bursa", "Antalya", "Eskişehir", "Any Location"]

interface MatchedUni {
  id: string
  name: string
  location: string
  ranking: string
  tuition: string
  matchScore: number | string
  reason: string
  featured?: boolean
  scholarship?: boolean
  type?: string
  programs?: string[]
}

export function FindMyFitModal({ isOpen, onClose, onSelectUniversity, onSaveToPlanner }: FindMyFitModalProps) {
  const [step, setStep] = useState<"form" | "loading" | "results">("form")
  const [degreeLevel, setDegreeLevel] = useState("bachelor")
  const [selectedField, setSelectedField] = useState("Computer Engineering")
  const [preferredCity, setPreferredCity] = useState("Istanbul")
  const [maxTuition, setMaxTuition] = useState("10000")
  const [minGPA, setMinGPA] = useState("3.2")
  const [requireScholarship, setRequireScholarship] = useState(true)

  // Demo matching results (structured for future ML/backend recommendation API binding)
  const [matchedResults, setMatchedResults] = useState<MatchedUni[]>([])

  const handleStartMatching = () => {
    setStep("loading")

    // Simulate AI processing delay (ready to be replaced with real backend recommendation API call)
    setTimeout(() => {
      setMatchedResults([
        {
          id: "koc-uni",
          name: "Koç University",
          location: "Istanbul, Turkey",
          type: "Private Non-Profit",
          ranking: "#1 in Turkey (QS #431)",
          matchScore: 96,
          tuition: "$19,500 / yr",
          scholarship: true,
          programs: ["Computer Engineering", "Data Science"],
          reason: "Top GPA match, strong AI research labs, and priority scholarship eligibility.",
          featured: true,
        },
        {
          id: "sabanci-uni",
          name: "Sabancı University",
          location: "Istanbul, Turkey",
          type: "Private Non-Profit",
          ranking: "#2 in Turkey (QS #500)",
          matchScore: 92,
          tuition: "$18,000 / yr",
          scholarship: true,
          programs: ["Computer Science & Engineering", "Software Systems"],
          reason: "Flexible diploma program allowing late specialization.",
        },
        {
          id: "itu-uni",
          name: "Istanbul Technical University (İTÜ)",
          location: "Istanbul, Turkey",
          type: "Public",
          ranking: "#3 in Engineering",
          matchScore: 88,
          tuition: "$2,500 / yr",
          scholarship: false,
          programs: ["Computer Engineering", "Artificial Intelligence"],
          reason: "Highly affordable public engineering powerhouse.",
        },
        {
          id: "bilkent-uni",
          name: "Bilkent University",
          location: "Ankara, Turkey",
          type: "Private Non-Profit",
          ranking: "#1 in Ankara",
          matchScore: 85,
          tuition: "$14,500 / yr",
          scholarship: true,
          programs: ["Computer Engineering"],
          reason: "Exceptional global reputation and full English instruction.",
        },
      ])
      setStep("results")
    }, 1200)
  }

  const handleReset = () => {
    setStep("form")
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl bg-white/95 backdrop-blur-2xl rounded-[36px] border border-slate-100 p-0 overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#001e40] via-[#002d5e] to-[#001e40] p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#00e3fd]/10 blur-[80px] rounded-full -mr-20 -mt-20 pointer-events-none" />
          
          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#00e3fd]/20 border border-[#00e3fd]/40 flex items-center justify-center text-[#00e3fd] shadow-inner">
                <Sparkles size={22} />
              </div>
              <div>
                <DialogTitle className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
                  Find My Fit <span className="text-xs font-bold bg-[#00e3fd] text-[#001f24] px-2.5 py-0.5 rounded-full uppercase tracking-wider">AI Recommendation</span>
                </DialogTitle>
                <DialogDescription className="text-slate-300 text-xs mt-0.5 font-medium">
                  Discover universities perfectly matched to your academic profile and preferences in Turkey.
                </DialogDescription>
              </div>
            </div>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-8 max-h-[75vh] overflow-y-auto">
          <AnimatePresence mode="wait">
            {step === "form" && (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                {/* Profile & Preferences */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Field of Interest */}
                  <div className="space-y-2 col-span-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1 flex items-center gap-1.5">
                      <GraduationCap size={14} className="text-[#006875]" /> Field of Interest / Program
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {POPULAR_FIELDS.map((field) => (
                        <button
                          key={field}
                          type="button"
                          onClick={() => setSelectedField(field)}
                          className={`text-xs font-bold px-3.5 py-2 rounded-xl border transition-all ${
                            selectedField === field
                              ? "bg-[#001e40] text-white border-[#001e40] shadow-md scale-[1.02]"
                              : "bg-slate-50 text-slate-600 border-slate-100 hover:border-slate-200"
                          }`}
                        >
                          {field}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Degree Level */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Degree Level</label>
                    <Select value={degreeLevel} onValueChange={(val) => val && setDegreeLevel(val)}>
                      <SelectTrigger className="h-12 bg-slate-50 border-slate-100 rounded-2xl font-bold text-[#001e40]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bachelor">Bachelor&apos;s Degree (Undergraduate)</SelectItem>
                        <SelectItem value="master">Master&apos;s Degree (Postgraduate)</SelectItem>
                        <SelectItem value="phd">PhD / Doctorate</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Preferred City */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1 flex items-center gap-1.5">
                      <MapPin size={14} className="text-[#006875]" /> Preferred Location
                    </label>
                    <Select value={preferredCity} onValueChange={(val) => val && setPreferredCity(val)}>
                      <SelectTrigger className="h-12 bg-slate-50 border-slate-100 rounded-2xl font-bold text-[#001e40]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {TURKISH_CITIES.map((city) => (
                          <SelectItem key={city} value={city}>
                            {city}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Max Annual Budget */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1 flex items-center gap-1.5">
                      <DollarSign size={14} className="text-[#006875]" /> Max Annual Tuition Budget
                    </label>
                    <Select value={maxTuition} onValueChange={(val) => val && setMaxTuition(val)}>
                      <SelectTrigger className="h-12 bg-slate-50 border-slate-100 rounded-2xl font-bold text-[#001e40]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="3000">Under $3,000 / year (Public)</SelectItem>
                        <SelectItem value="10000">Under $10,000 / year</SelectItem>
                        <SelectItem value="20000">Under $20,000 / year</SelectItem>
                        <SelectItem value="any">No Budget Limit</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Your Academic GPA */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1 flex items-center gap-1.5">
                      <Target size={14} className="text-[#006875]" /> Current GPA / Score
                    </label>
                    <Input
                      value={minGPA}
                      onChange={(e) => setMinGPA(e.target.value)}
                      placeholder="e.g. 3.5 / 4.0"
                      className="h-12 bg-slate-50 border-slate-100 rounded-2xl font-bold text-[#001e40]"
                    />
                  </div>
                </div>

                {/* Scholarship Toggle */}
                <div className="p-4 bg-slate-50/80 rounded-2xl border border-slate-100 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-black text-[#001e40]">Prioritize Scholarship Opportunities</p>
                    <p className="text-[11px] text-slate-500 font-medium">Show universities with active merit & financial assistance for international students.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setRequireScholarship(!requireScholarship)}
                    className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                      requireScholarship ? "bg-[#001e40]" : "bg-slate-300"
                    }`}
                  >
                    <motion.div
                      animate={{ x: requireScholarship ? 24 : 0 }}
                      className="w-4 h-4 bg-white rounded-full shadow-sm"
                    />
                  </button>
                </div>

                {/* Footer Action */}
                <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                  <Button variant="ghost" onClick={onClose} className="h-12 px-6 rounded-xl font-bold text-slate-500">
                    Cancel
                  </Button>
                  <Button
                    onClick={handleStartMatching}
                    className="h-12 px-8 bg-gradient-to-r from-[#001e40] to-[#003366] text-white hover:from-[#002d5e] hover:to-[#004080] rounded-xl font-black shadow-xl gap-2 active:scale-95 transition-all"
                  >
                    <Sparkles size={18} className="text-[#00e3fd]" /> Run Recommendation Engine
                  </Button>
                </div>
              </motion.div>
            )}

            {step === "loading" && (
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="py-16 flex flex-col items-center justify-center text-center space-y-6"
              >
                <div className="relative w-20 h-20">
                  <div className="absolute inset-0 rounded-full border-4 border-[#00e3fd]/20 animate-ping" />
                  <div className="w-full h-full rounded-full border-4 border-[#001e40] border-t-[#00e3fd] animate-spin flex items-center justify-center">
                    <Sparkles size={24} className="text-[#001e40]" />
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-black text-[#001e40] tracking-tight">Analyzing Your Academic Profile...</h4>
                  <p className="text-xs text-slate-400 font-medium max-w-sm mt-1 mx-auto">
                    Comparing your preferences with Turkish university admission criteria, scholarship availability, and acceptance trends.
                  </p>
                </div>
              </motion.div>
            )}

            {step === "results" && (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-black text-[#001e40] tracking-tight">
                      Found {matchedResults.length} Universities Matched to You
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      Based on <span className="font-bold text-[#001e40]">{selectedField}</span> in <span className="font-bold text-[#001e40]">{preferredCity}</span>.
                    </p>
                  </div>
                  <Button variant="outline" onClick={handleReset} className="h-9 text-xs rounded-xl font-bold gap-1 border-slate-200">
                    <ChevronLeft size={14} /> Adjust Filters
                  </Button>
                </div>

                {/* Match Cards */}
                <div className="space-y-4">
                  {matchedResults.map((uni) => (
                    <div
                      key={uni.id}
                      className="p-6 bg-slate-50/70 hover:bg-white rounded-3xl border border-slate-100 hover:border-blue-100 hover:shadow-xl transition-all duration-300 space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-black text-[#001e40] text-lg">{uni.name}</h4>
                            {uni.featured && (
                              <Badge className="bg-[#00e3fd]/20 text-[#006875] border-none font-bold text-[9px] uppercase tracking-wider px-2 py-0.5">
                                Top Choice
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-slate-400 font-bold mt-0.5">{uni.location} · {uni.ranking}</p>
                        </div>
                        <Badge className="bg-[#001e40] text-[#00e3fd] border-none font-black text-xs px-3 py-1.5 rounded-full shrink-0 shadow-md">
                          {uni.matchScore}% MATCH
                        </Badge>
                      </div>

                      <p className="text-xs text-slate-600 bg-white p-3 rounded-xl border border-slate-100/60 font-medium">
                        💡 <span className="font-bold text-[#001e40]">Why it fits:</span> {uni.reason}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100/80">
                        <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
                          <span>Tuition: <strong className="text-[#006875]">{uni.tuition}</strong></span>
                          {uni.scholarship && (
                            <span className="text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase">
                              Scholarship Available
                            </span>
                          )}
                        </div>

                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            onClick={() => {
                              if (onSaveToPlanner) {
                                onSaveToPlanner({
                                  id: uni.id,
                                  name: uni.name,
                                  location: uni.location,
                                  ranking: uni.ranking,
                                  tuition: uni.tuition,
                                  match: String(uni.matchScore),
                                })
                              }
                            }}
                            className="h-10 px-4 rounded-xl text-xs font-bold gap-1.5 border-slate-200"
                          >
                            <Bookmark size={14} /> Shortlist
                          </Button>
                          <Button
                            onClick={() => {
                              onClose()
                              if (onSelectUniversity) onSelectUniversity(uni.id)
                            }}
                            className="h-10 px-5 bg-[#001e40] hover:bg-[#003366] text-white rounded-xl text-xs font-black shadow-md gap-1"
                          >
                            View Details <ChevronRight size={14} />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  )
}
