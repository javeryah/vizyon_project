"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sidebar } from "@/components/sidebar"
import { motion } from "framer-motion"
import { ChevronRight, GraduationCap, MapPin, Search, Sparkles, Star, TrendingUp, Plus, SlidersHorizontal, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { NavigateFunction } from "@/lib/types"
import { apiGet } from "@/lib/api"
import { FindMyFitModal } from "@/components/ui/FindMyFitModal"
import { AddUniversityModal } from "@/components/ui/AddUniversityModal"
import { UniversityCard, UniversityCardData } from "@/components/ui/UniversityCard"
import { EmptyState } from "@/components/ui/EmptyState"

export default function UniversitiesPage({ onNavigate }: { onNavigate: NavigateFunction }) {
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [scholarshipOnly, setScholarshipOnly] = useState(false)
  const [universities, setUniversities] = useState<UniversityCardData[]>([])
  const [savedIds, setSavedIds] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  // Modals state
  const [isFindFitOpen, setIsFindFitOpen] = useState(false)
  const [isAddManualOpen, setIsAddManualOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3000)
  }

  useEffect(() => {
    apiGet("/universities")
      .then((res) => {
        const data = (res.data ?? []).map(
          (u: {
            id?: string | number
            name?: string
            location?: string
            type?: string
            ranking?: number | string
            match?: number | string
            programs?: string[]
            tuition?: string
            image_url?: string
            scholarship?: boolean
            featured?: boolean
          }): UniversityCardData => ({
            id: String(u.id || Math.random()),
            name: u.name || "",
            location: u.location || "",
            type: u.type || "",
            ranking: u.ranking ? (typeof u.ranking === "number" ? `#${u.ranking}` : String(u.ranking)) : "",
            match: u.match ? (typeof u.match === "number" ? `${u.match}%` : String(u.match)) : "",
            programs: Array.isArray(u.programs) ? u.programs : [],
            tuition: u.tuition || "",
            image_url: u.image_url || "",
            scholarship: !!u.scholarship,
            featured: !!u.featured,
          })
        )

        // Initial default list fallback if empty
        if (data.length === 0) {
          setUniversities([
            {
              id: "koc-1",
              name: "Koç University",
              location: "Istanbul, Turkey",
              type: "Private",
              ranking: "#1 in Turkey",
              match: "96%",
              programs: ["Computer Engineering", "Data Science", "Economics"],
              tuition: "$19,500 / yr",
              scholarship: true,
              featured: true,
              image_url: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=800&auto=format&fit=crop",
            },
            {
              id: "sabanci-2",
              name: "Sabancı University",
              location: "Istanbul, Turkey",
              type: "Private",
              ranking: "#2 in Turkey",
              match: "92%",
              programs: ["Computer Science", "Industrial Eng", "Management"],
              tuition: "$18,000 / yr",
              scholarship: true,
              featured: true,
              image_url: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800&auto=format&fit=crop",
            },
            {
              id: "itu-3",
              name: "Istanbul Technical University",
              location: "Istanbul, Turkey",
              type: "Public",
              ranking: "#3 Engineering",
              match: "88%",
              programs: ["Artificial Intelligence", "Aeronautical Eng", "Architecture"],
              tuition: "$2,500 / yr",
              scholarship: false,
              featured: false,
              image_url: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?q=80&w=800&auto=format&fit=crop",
            },
            {
              id: "metu-4",
              name: "Middle East Technical University",
              location: "Ankara, Turkey",
              type: "Public",
              ranking: "#1 Public Univ",
              match: "85%",
              programs: ["Software Engineering", "Mechanical Eng", "Physics"],
              tuition: "$2,800 / yr",
              scholarship: true,
              featured: false,
              image_url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop",
            },
            {
              id: "bilkent-5",
              name: "Bilkent University",
              location: "Ankara, Turkey",
              type: "Private",
              ranking: "Top Research Univ",
              match: "83%",
              programs: ["Electrical & Electronics", "International Relations"],
              tuition: "$14,500 / yr",
              scholarship: true,
              featured: false,
              image_url: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?q=80&w=800&auto=format&fit=crop",
            },
            {
              id: "bogazici-6",
              name: "Boğaziçi University",
              location: "Istanbul, Turkey",
              type: "Public",
              ranking: "Top Liberal Arts & Science",
              match: "80%",
              programs: ["Business Admin", "Molecular Biology", "Civil Eng"],
              tuition: "$3,000 / yr",
              scholarship: false,
              featured: false,
              image_url: "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?q=80&w=800&auto=format&fit=crop",
            },
          ])
        } else {
          setUniversities(data)
        }
      })
      .catch((err) => {
        console.error(err)
        setError("Failed to load universities. Please try again.")
      })
      .finally(() => setLoading(false))
  }, [])

  // Add custom university manually
  const handleAddCustomUniversity = (newUni: UniversityCardData) => {
    setUniversities((prev) => [newUni, ...prev])
    showToast(`Added "${newUni.name}" to your university list!`)
  }

  // Toggle Save to shortlist
  const handleToggleSave = (uni: UniversityCardData) => {
    if (savedIds.includes(uni.id)) {
      setSavedIds((prev) => prev.filter((id) => id !== uni.id))
      showToast(`Removed "${uni.name}" from shortlist`)
    } else {
      setSavedIds((prev) => [...prev, uni.id])
      showToast(`Saved "${uni.name}" to your shortlist!`)
    }
  }

  // Add to planner action
  const handleAddToPlanner = (uni: UniversityCardData) => {
    showToast(`Added application timeline for "${uni.name}" to My Planner`)
    // Also mark as saved if not already
    if (!savedIds.includes(uni.id)) {
      setSavedIds((prev) => [...prev, uni.id])
    }
  }

  // Safe filtering
  const filtered = universities.filter((u) => {
    const matchSearch =
      (u.name?.toLowerCase() ?? "").includes(search.toLowerCase()) ||
      (u.location?.toLowerCase() ?? "").includes(search.toLowerCase()) ||
      (u.programs ?? []).some((p) => p.toLowerCase().includes(search.toLowerCase()))

    const matchType =
      typeFilter === "all" ||
      (u.type?.toLowerCase() ?? "") === typeFilter.toLowerCase()

    const matchScholarship = !scholarshipOnly || u.scholarship

    return matchSearch && matchType && matchScholarship
  })

  // Live stats
  const scholarshipCount = universities.filter((u) => u.scholarship).length
  const matchCount = universities.filter((u) => {
    const matchScore = parseInt(String(u.match || "0"))
    return matchScore >= 75
  }).length

  return (
    <div className="flex min-h-screen bg-[#f7f9fb]">
      <Sidebar currentScreen="universities" onNavigate={onNavigate} />

      <main className="flex-1 ml-64 p-10 max-w-7xl mx-auto w-full relative">
        {/* Toast Notification */}
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-10 z-50 bg-[#001e40] text-white px-5 py-3 rounded-2xl shadow-2xl border border-white/20 flex items-center gap-3 text-xs font-bold"
          >
            <CheckCircle2 size={16} className="text-[#00e3fd]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}

        {/* Page Header */}
        <header className="mb-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 pb-6 border-b border-slate-200/60">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Discovery Hub</span>
              <span className="text-slate-300">•</span>
              <Badge className="bg-[#9cf0ff]/30 text-[#006875] border-none font-bold text-[10px] px-3 py-0.5 rounded-full flex items-center gap-1.5">
                <Sparkles size={12} />
                AI Match Active
              </Badge>
            </div>
            <h2 className="text-4xl font-black text-[#001e40] tracking-tight">Universities Directory</h2>
            <p className="text-slate-500 mt-1 font-medium text-sm">
              Discover, compare, and shortlist top Turkish universities tailored to your academic profile.
            </p>
          </div>

          {/* TWO PRIMARY ACTIONS (Requirement #1) */}
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            {/* BUTTON 1: Find My Fit (Primary CTA) */}
            <Button
              onClick={() => setIsFindFitOpen(true)}
              className="h-13 px-7 bg-gradient-to-r from-[#001e40] via-[#003366] to-[#001e40] hover:from-[#002d5e] hover:to-[#004080] text-white rounded-2xl font-black text-sm shadow-xl hover:shadow-cyan-950/20 gap-2.5 active:scale-95 transition-all border border-cyan-400/30"
            >
              <Sparkles size={18} className="text-[#00e3fd] animate-pulse" />
              <span>Find My Fit</span>
            </Button>

            {/* BUTTON 2: Add Manually (Secondary CTA) */}
            <Button
              variant="outline"
              onClick={() => setIsAddManualOpen(true)}
              className="h-13 px-6 bg-white hover:bg-slate-50 text-[#001e40] border-slate-200 rounded-2xl font-bold text-sm shadow-sm gap-2 active:scale-95 transition-all"
            >
              <Plus size={18} className="text-slate-600" />
              <span>Add Manually</span>
            </Button>
          </div>
        </header>

        {/* Filter Bar */}
        <div className="bg-white/80 backdrop-blur-xl p-6 rounded-[32px] border border-white shadow-sm mb-10 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1 space-y-2 w-full">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">
                Search University / City / Program
              </label>
              <div className="relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="e.g. Koç, Istanbul, Computer Engineering..."
                  className="h-12 pl-12 bg-slate-50/70 border-slate-100 rounded-2xl font-bold text-[#001e40]"
                />
              </div>
            </div>

            <div className="w-full md:w-48 space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Type</label>
              <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v ?? "all")}>
                <SelectTrigger className="h-12 bg-slate-50/70 border-slate-100 rounded-2xl font-bold text-[#001e40]">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="public">Public</SelectItem>
                  <SelectItem value="private">Private</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={() => setScholarshipOnly(!scholarshipOnly)}
              variant={scholarshipOnly ? "default" : "outline"}
              className={`h-12 px-6 rounded-2xl font-bold text-xs gap-2 transition-all ${
                scholarshipOnly
                  ? "bg-[#001e40] text-white shadow-md"
                  : "bg-slate-50 border-slate-100 text-slate-600 hover:bg-slate-100"
              }`}
            >
              <SlidersHorizontal size={16} />
              {scholarshipOnly ? "Scholarships Only" : "Filter Scholarship"}
            </Button>
          </div>
        </div>

        {/* Live Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            { label: "Universities Listed", value: String(universities.length), icon: <GraduationCap className="text-blue-500" size={22} /> },
            { label: "High AI Match Fit", value: String(matchCount), icon: <Sparkles className="text-cyan-500" size={22} /> },
            { label: "Scholarship Grants", value: String(scholarshipCount), icon: <TrendingUp className="text-emerald-500" size={22} /> },
          ].map((s) => (
            <div key={s.label} className="bg-white p-6 rounded-[28px] border border-slate-50 shadow-sm flex items-center gap-5">
              <div className="p-3 bg-slate-50 rounded-2xl">{s.icon}</div>
              <div>
                <p className="text-2xl font-black text-[#001e40]">
                  {loading ? "—" : s.value}
                </p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div>
          {loading ? (
            <div className="col-span-3 flex flex-col items-center justify-center py-24 gap-4">
              <div className="w-10 h-10 border-4 border-[#001e40] border-t-[#00e3fd] rounded-full animate-spin" />
              <p className="text-slate-400 font-bold text-sm">Loading universities...</p>
            </div>
          ) : error ? (
            <div className="col-span-3 text-center py-20">
              <p className="text-rose-500 font-bold">{error}</p>
              <Button
                onClick={() => window.location.reload()}
                className="mt-4 bg-[#001e40] text-white rounded-xl px-6 h-11 font-bold"
              >
                Retry
              </Button>
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState
              title="No universities match your search"
              description="Try adjusting your search criteria or clear your active filters."
              actionLabel="Reset Filters"
              onAction={() => {
                setSearch("")
                setTypeFilter("all")
                setScholarshipOnly(false)
              }}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((uni) => (
                <UniversityCard
                  key={uni.id}
                  university={uni}
                  isSaved={savedIds.includes(uni.id)}
                  onViewDetails={(id) => onNavigate("university-detail", { id })}
                  onSave={handleToggleSave}
                  onAddToPlanner={handleAddToPlanner}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="w-full bg-[#001e40] text-white p-16 mt-20 -mx-10 w-[calc(100%+80px)] rounded-t-[60px]">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="space-y-4 text-center md:text-left">
              <h3 className="text-3xl font-black tracking-tighter">VIZYON</h3>
              <p className="text-white/40 text-sm">© 2024 VIZYON AI Intelligence. Empowering global education.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 text-xs font-black uppercase tracking-widest text-white/60">
              <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms</Link>
              <Link href="#" className="hover:text-white transition-colors">Support</Link>
            </div>
          </div>
        </footer>
      </main>

      {/* Modals */}
      <FindMyFitModal
        isOpen={isFindFitOpen}
        onClose={() => setIsFindFitOpen(false)}
        onSelectUniversity={(id) => onNavigate("university-detail", { id })}
        onSaveToPlanner={(uni) => handleAddToPlanner(uni)}
      />

      <AddUniversityModal
        isOpen={isAddManualOpen}
        onClose={() => setIsAddManualOpen(false)}
        onAddUniversity={handleAddCustomUniversity}
      />
    </div>
  )
}