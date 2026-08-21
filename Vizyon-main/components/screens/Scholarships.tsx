"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Sidebar } from "@/components/sidebar"
import { ChevronRight, Sparkles, Globe, Search, Landmark, Building, CheckCircle, Award } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { NavigateFunction } from "@/lib/types"

export default function ScholarshipListingsPage({ onNavigate }: { onNavigate: NavigateFunction }) {
  const [providerFilter, setProviderFilter] = useState("all")
  const [degreeFilter, setDegreeFilter] = useState("undergrad")
  const [searchQuery, setSearchQuery] = useState("")

  const scholarships = [
    {
      id: "turkiye-burslari",
      title: "Türkiye Bursları Government Grant 2024",
      description: "Full funding including tuition, accommodation, health insurance, and monthly stipend for international students in Turkey.",
      type: "Government",
      amount: "Full Coverage + Stipend",
      deadline: "20 Feb 2024",
      criteria: ["GPA: 75% and above", "Open to all international nationalities", "Undergraduate & Graduate"],
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=400&auto=format&fit=crop",
    },
    {
      id: "koc-excellence",
      title: "Koç Excellence Merit Award",
      description: "Merit-based scholarships for high-achieving undergraduate engineering and science candidates.",
      type: "University-based",
      amount: "100% Tuition Waiver ($19,500)",
      deadline: "15 May 2024",
      criteria: ["SAT: 1450+ Required", "Engineering & Science Faculties"],
      icon: <Landmark size={24} className="text-[#006875]" />,
    },
    {
      id: "sabanci-stem",
      title: "Sabancı Foundation STEM Grant",
      description: "Comprehensive tuition support for female students in Computer Science and Engineering fields across Turkey.",
      type: "Private Foundation",
      amount: "Partial to Full Tuition",
      deadline: "01 Jul 2024",
      criteria: ["Female STEM Candidates", "Bachelor's & Master's Degrees"],
      icon: <Building size={24} className="text-purple-600" />,
    },
  ]

  const filtered = scholarships.filter((s) => {
    const matchSearch = s.title.toLowerCase().includes(searchQuery.toLowerCase()) || s.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchProvider = providerFilter === "all" || s.type.toLowerCase().includes(providerFilter.toLowerCase())
    return matchSearch && matchProvider
  })

  return (
    <div className="flex min-h-screen bg-[#f7f9fb]">
      <Sidebar currentScreen="scholarships" onNavigate={onNavigate} />

      {/* Main Content */}
      <main className="flex-1 ml-64 p-10 max-w-7xl mx-auto w-full space-y-10">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-4 border-b border-slate-200/60">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Financial Aid Hub</span>
              <span className="text-slate-300">•</span>
              <Badge className="bg-[#9cf0ff]/30 text-[#006875] border-none font-bold text-[10px] px-3 py-0.5 rounded-full flex items-center gap-1.5">
                <Sparkles size={12} />
                AI Personal Match Active
              </Badge>
            </div>
            <h2 className="text-4xl font-black text-[#001e40] tracking-tight">Scholarship Directory</h2>
            <p className="text-slate-500 mt-1 font-medium text-sm">
              Discover active government, university, and foundation scholarship grants in Turkey.
            </p>
          </div>
        </header>

        {/* Filter Bar */}
        <section className="bg-white/80 backdrop-blur-xl p-6 rounded-[32px] border border-white shadow-sm space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-5 space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Search Keywords</label>
              <div className="relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-12 pl-12 bg-slate-50 border-slate-100 rounded-2xl font-bold text-xs text-[#001e40]"
                  placeholder="e.g. Türkiye Bursları, Engineering, Tuition Waiver..."
                />
              </div>
            </div>

            <div className="md:col-span-4 space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Degree Level</label>
              <Select value={degreeFilter} onValueChange={(val) => val && setDegreeFilter(val)}>
                <SelectTrigger className="h-12 bg-slate-50 border-slate-100 rounded-2xl font-bold text-xs text-[#001e40]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="undergrad">Undergraduate (Bachelor&apos;s)</SelectItem>
                  <SelectItem value="masters">Master&apos;s Degree</SelectItem>
                  <SelectItem value="phd">PhD / Doctorate</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="md:col-span-3">
              <Button className="w-full h-12 bg-[#001e40] hover:bg-[#003366] text-white rounded-2xl font-bold text-xs gap-2 shadow-lg">
                <Search size={16} /> Filter Results
              </Button>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center gap-4">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Provider Type:</span>
            <div className="flex flex-wrap gap-2">
              {["all", "Government", "University-based", "Private"].map((prov) => (
                <Badge
                  key={prov}
                  onClick={() => setProviderFilter(prov)}
                  className={`px-4 py-1.5 rounded-full cursor-pointer transition-all text-xs font-bold ${
                    providerFilter === prov
                      ? "bg-[#001e40] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {prov === "all" ? "All Providers" : prov}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Scholarship Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((s) => (
            <Card key={s.id} className="flex flex-col group border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 bg-white rounded-[32px] overflow-hidden">
              <CardHeader className="flex flex-row items-start justify-between pb-3 p-6">
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100 shrink-0">
                  {s.image ? <img src={s.image} className="w-full h-full object-cover rounded-2xl" /> : s.icon}
                </div>
                <Badge variant="outline" className="rounded-full px-3 py-1 text-[9px] font-black uppercase tracking-widest border-slate-100 text-slate-400">
                  {s.type}
                </Badge>
              </CardHeader>

              <CardContent className="flex-1 space-y-4 px-6">
                <div>
                  <CardTitle className="text-lg font-black text-[#001e40] group-hover:text-blue-600 transition-colors leading-snug">
                    {s.title}
                  </CardTitle>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed line-clamp-3 font-medium">{s.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50/70 rounded-2xl border border-slate-100/60">
                  <div>
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Amount</p>
                    <p className="text-xs font-black text-[#006875]">{s.amount}</p>
                  </div>
                  <div>
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Deadline</p>
                    <p className="text-xs font-black text-[#001e40]">{s.deadline}</p>
                  </div>
                </div>

                <div className="space-y-1.5 pt-1">
                  {s.criteria.map((c, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-bold text-slate-600">
                      <CheckCircle size={13} className="text-[#00e3fd]" />
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="flex flex-col gap-2 p-6 pt-2 mt-auto">
                <Button className="w-full bg-[#001e40] hover:bg-[#003366] text-white rounded-xl font-bold text-xs h-11 shadow-md">
                  Apply for Scholarship
                </Button>
              </CardFooter>
            </Card>
          ))}

          {/* AI Banner Card */}
          <motion.div
            whileHover={{ y: -4 }}
            className="bg-gradient-to-br from-[#001e40] to-[#002d5e] rounded-[32px] p-8 flex flex-col items-center justify-center text-center gap-6 relative overflow-hidden shadow-xl text-white"
          >
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
              <Sparkles size={30} className="text-[#00e3fd]" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white">Need Custom Grants?</h3>
              <p className="text-white/70 text-xs mt-2 leading-relaxed">Let VIZYON AI calculate your eligibility score for 100+ private foundation grants.</p>
            </div>
            <Button
              onClick={() => onNavigate("profiling")}
              className="w-full bg-[#00e3fd] hover:bg-[#00daf3] text-[#001f24] font-black rounded-xl text-xs h-12 shadow-lg transition-all"
            >
              Run Eligibility Check
            </Button>
          </motion.div>
        </section>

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
