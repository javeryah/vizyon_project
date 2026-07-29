"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sidebar } from "@/components/sidebar"
import { motion } from "framer-motion"
import { ChevronRight, GraduationCap, MapPin, Search, Sparkles, Star, TrendingUp } from "lucide-react"
import Link from "next/link"
import { NavigateFunction } from "@/lib/types"
import { apiGet } from "@/lib/api"

// Improved University Interface
interface University {
  id: string
  name?: string
  location?: string
  type?: string
  ranking?: string
  match?: string
  programs?: string[]
  tuition?: string
  image_url?: string
  scholarship?: boolean
  featured?: boolean
}

export default function UniversitiesPage({ onNavigate }: { onNavigate: NavigateFunction }) {
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [universities, setUniversities] = useState<University[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    apiGet("/universities")
      .then((res) => {
        const data = (res.data ?? []).map((u: any): University => ({
          id: u.id || "",
          name: u.name,
          location: u.location,
          type: u.type,
          ranking: u.ranking,
          match: u.match,
          programs: Array.isArray(u.programs) ? u.programs : [],
          tuition: u.tuition,
          image_url: u.image_url,
          scholarship: !!u.scholarship,
          featured: !!u.featured,
        }))
        setUniversities(data)
      })
      .catch((err) => {
        console.error(err)
        setError("Failed to load universities. Please try again.")
      })
      .finally(() => setLoading(false))
  }, [])

  // Safe filtering
  const filtered = universities.filter((u) => {
    const matchSearch =
      (u.name?.toLowerCase() ?? "").includes(search.toLowerCase()) ||
      (u.location?.toLowerCase() ?? "").includes(search.toLowerCase())

    const matchType =
      typeFilter === "all" ||
      (u.type?.toLowerCase() ?? "") === typeFilter.toLowerCase()

    return matchSearch && matchType
  })

  // Live stats
  const scholarshipCount = universities.filter((u) => u.scholarship).length
  const matchCount = universities.filter((u) => {
    const matchScore = parseInt(u.match || "0")
    return matchScore >= 75
  }).length

  return (
    <div className="flex min-h-screen bg-[#f7f9fb]">
      <Sidebar currentScreen="universities" onNavigate={onNavigate} />

      <main className="flex-1 ml-64 p-10 max-w-7xl mx-auto w-full">
        {/* Header */}
        <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <h2 className="text-4xl font-black text-[#001e40] tracking-tight">Universities</h2>
            <p className="text-slate-500 mt-2 font-medium">Explore top Turkish universities matched to your profile.</p>
          </div>
          <Badge className="bg-[#9cf0ff]/20 text-[#006875] border-none font-bold py-2 px-5 rounded-full flex items-center gap-2 animate-pulse">
            <Sparkles size={16} />
            AI Match Active
          </Badge>
        </header>

        {/* Filter Bar */}
        <div className="bg-white/70 backdrop-blur-xl p-6 rounded-[28px] border border-white shadow-sm mb-10 flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Search</label>
            <div className="relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="University name or city..."
                className="h-12 pl-12 bg-slate-50/50 border-slate-100 rounded-xl font-bold text-[#001e40]"
              />
            </div>
          </div>

          <div className="w-full md:w-48 space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Type</label>
            <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v ?? "all")}>
              <SelectTrigger className="h-12 bg-slate-50/50 border-slate-100 rounded-xl font-bold text-[#001e40]">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="public">Public</SelectItem>
                <SelectItem value="private">Private</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button className="h-12 px-8 bg-[#001e40] hover:bg-[#003366] text-white rounded-xl font-black shadow-lg gap-2">
            <Search size={18} /> Search
          </Button>
        </div>

        {/* Live Stats */}
        <div className="grid grid-cols-3 gap-6 mb-10">
          {[
            { label: "Universities Listed", value: String(universities.length), icon: <GraduationCap className="text-blue-500" size={22} /> },
            { label: "AI Matches Found", value: String(matchCount), icon: <Sparkles className="text-cyan-500" size={22} /> },
            { label: "Scholarship Options", value: String(scholarshipCount), icon: <TrendingUp className="text-emerald-500" size={22} /> },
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

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            <div className="col-span-3 flex flex-col items-center justify-center py-24 gap-4">
              <div className="w-10 h-10 border-4 border-[#001e40] border-t-transparent rounded-full animate-spin" />
              <p className="text-slate-400 font-bold">Loading universities...</p>
            </div>
          ) : error ? (
            <div className="col-span-3 text-center py-24">
              <p className="text-rose-500 font-bold">{error}</p>
              <Button
                onClick={() => window.location.reload()}
                className="mt-4 bg-[#001e40] text-white rounded-xl px-6 h-11 font-bold"
              >
                Retry
              </Button>
            </div>
          ) : filtered.length === 0 ? (
            <div className="col-span-3 text-center py-24">
              <p className="text-slate-400 font-bold text-lg">No universities found.</p>
              <p className="text-slate-300 text-sm mt-1">Try adjusting your search or filter.</p>
            </div>
          ) : (
            filtered.map((uni, i) => (
              <motion.div
                key={uni.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className={`group bg-white rounded-[32px] border overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col ${
                  uni.featured ? "border-[#00e3fd]/40 shadow-lg shadow-cyan-100/50" : "border-slate-50 shadow-sm"
                }`}
              >
                {/* Image Section */}
                <div className="h-40 relative overflow-hidden">
                  <img
                    src={uni.image_url || "/placeholder-university.jpg"}
                    alt={uni.name || "University"}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/placeholder-university.jpg"
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001e40]/60 to-transparent" />

                  <div className="absolute top-4 left-4 flex gap-2">
                    {uni.featured && (
                      <span className="bg-[#00e3fd] text-[#001f24] text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-1">
                        <Star size={10} /> Top Match
                      </span>
                    )}
                    {uni.scholarship && (
                      <span className="bg-emerald-400 text-emerald-900 text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                        Scholarship
                      </span>
                    )}
                  </div>

                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-[#001e40] shadow-sm">
                    {uni.match || "—"} MATCH
                  </div>

                  <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white">
                    <MapPin size={12} />
                    <span className="text-xs font-bold">{uni.location || "Turkey"}</span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-7 flex flex-col flex-1 space-y-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-black text-[#001e40] text-lg leading-tight tracking-tight">
                        {uni.name || "Unnamed University"}
                      </h3>
                      <Badge variant="outline" className="shrink-0 text-[9px] font-black uppercase tracking-widest border-slate-100 text-slate-400 rounded-full">
                        {uni.type || "N/A"}
                      </Badge>
                    </div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
                      {uni.ranking || "Ranking not available"}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {(uni.programs || []).slice(0, 3).map((p, idx) => (
                      <span key={idx} className="text-[10px] font-bold bg-slate-50 text-slate-600 px-3 py-1.5 rounded-xl">
                        {p}
                      </span>
                    ))}
                    {(uni.programs?.length ?? 0) > 3 && (
                      <span className="text-[10px] font-bold bg-slate-50 text-slate-400 px-3 py-1.5 rounded-xl">
                        +{(uni.programs?.length ?? 0) - 3} more
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-50 mt-auto">
                    <div>
                      <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Avg. Tuition</p>
                      <p className="text-sm font-black text-[#006875]">{uni.tuition || "—"}</p>
                    </div>
                    <Button
                      onClick={() => onNavigate("university-detail", { id: uni.id })}
                      className="h-10 px-5 bg-[#001e40] hover:bg-[#003366] text-white rounded-xl font-black text-xs shadow-md gap-1.5 active:scale-95 transition-all"
                    >
                      View <ChevronRight size={14} />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))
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
    </div>
  )
}