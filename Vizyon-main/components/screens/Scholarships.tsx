"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Sidebar } from "@/components/sidebar"
import { ChevronRight, Sparkles, Globe, Search, Landmark, Building, CheckCircle } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { NavigateFunction } from "@/lib/types"

export default function ScholarshipListingsPage({ onNavigate }: { onNavigate: NavigateFunction }) {
  return (
    <div className="flex min-h-screen bg-[#f7f9fb]">
      <Sidebar currentScreen="scholarships" onNavigate={onNavigate} />

      {/* Main Content */}
      <main className="flex-1 ml-64 p-10 max-w-7xl mx-auto w-full">
        {/* Header */}
        <header className="mb-10">
          <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">
            <span>Scholarships</span>
            <ChevronRight size={12} className="text-slate-300" />
            <span className="text-blue-600">Listing</span>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <h2 className="text-4xl font-black text-[#001e40] tracking-tight">Scholarship Directory</h2>
              <p className="text-slate-500 mt-2 font-medium">Refine your search to find the perfect funding opportunity.</p>
            </div>
            <Badge className="bg-[#9cf0ff]/20 text-[#006875] border-none font-bold py-2 px-5 rounded-full flex items-center gap-2 animate-pulse">
              <Sparkles size={16} />
              AI Personal Match On
            </Badge>
          </div>
        </header>

        {/* Filter Bar */}
        <section className="mb-10">
          <Card className="p-6 border-none shadow-sm bg-white/70 backdrop-blur-xl rounded-2xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-4 space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Location</label>
                <div className="relative">
                  <Globe size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <Input className="h-12 pl-12 bg-slate-50/50 border-slate-100 rounded-xl" placeholder="Country (Turkey, Germany...)" />
                </div>
              </div>
              <div className="md:col-span-3 space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Degree Level</label>
                <Select>
                  <SelectTrigger className="h-12 bg-slate-50/50 border-slate-100 rounded-xl">
                    <SelectValue placeholder="Undergraduate" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="undergrad">Undergraduate</SelectItem>
                    <SelectItem value="masters">Master's</SelectItem>
                    <SelectItem value="phd">PhD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="md:col-span-3 space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Funding Type</label>
                <Select>
                  <SelectTrigger className="h-12 bg-slate-50/50 border-slate-100 rounded-xl">
                    <SelectValue placeholder="Full Funding" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full">Full Funding</SelectItem>
                    <SelectItem value="partial">Partial Tuition</SelectItem>
                    <SelectItem value="stipend">Stipend Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="md:col-span-2">
                <Button className="w-full h-12 bg-[#001e40] hover:bg-[#003366] text-white rounded-xl font-bold gap-2 shadow-lg">
                  <Search size={18} />
                  Search
                </Button>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-50 flex items-center gap-4">
              <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Provider Type</span>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-[#001e40] text-white hover:bg-[#001e40] px-4 py-1.5 rounded-full cursor-pointer">Government</Badge>
                <Badge variant="outline" className="bg-white border-slate-100 text-slate-500 hover:border-blue-200 px-4 py-1.5 rounded-full cursor-pointer transition-colors">University-based</Badge>
                <Badge variant="outline" className="bg-white border-slate-100 text-slate-500 hover:border-blue-200 px-4 py-1.5 rounded-full cursor-pointer transition-colors">Private Foundation</Badge>
              </div>
            </div>
          </Card>
        </section>

        {/* Scholarship Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ScholarshipCard 
            title="Türkiye Bursları 2024"
            description="Full funding for international students at all higher education levels in Turkey."
            type="Government"
            amount="Full Coverage"
            deadline="20 Feb 2024"
            criteria={["GPA: 75% and above", "Open to all nationalities"]}
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuCyoCbNqpBjY20lZjTzU_dsAnfm2Yo1GJyiYKWfKZiOe55g_VR3C7ctDefTT4I052nrmeXB42YuOGi5fLmOsPC_PqBkoj1kJsMNiFTUocGql2uvsS_DAbB1S-5mjB2iwbzvHOxsj77BLanhQqRFjDIHENUpPdsmO-hzBMyoLt0gVtvEF60meFGlUW-ZLoG-bTbgHZxZJGg5NckFOif_O-7nqFKVLnFQIuGb66XrseUoXJgU3MtahfhKFtAv87xUz56a1zpPIYLV6IA"
          />
          <ScholarshipCard 
            title="Koç Excellence Award"
            description="Merit-based scholarships for high-achieving undergraduate engineering candidates."
            type="University-based"
            amount="$15,000 / Year"
            deadline="15 May 2024"
            criteria={["SAT: 1450+ Required", "Engineering Faculty Only"]}
            icon={<Landmark size={24} className="text-[#006875]" />}
          />
          <ScholarshipCard 
            title="Sabancı Foundation Grant"
            description="Comprehensive support for female students in STEM fields across Turkey."
            type="Private"
            amount="Partial Tuition"
            deadline="01 Jul 2024"
            criteria={["Female Candidates", "Master's & PhD Only"]}
            icon={<Building size={24} className="text-purple-600" />}
          />

          {/* AI CTA Card */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-[#001e40] rounded-3xl p-8 flex flex-col items-center justify-center text-center gap-6 relative overflow-hidden shadow-xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent"></div>
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center border border-white/20 relative z-10">
              <Sparkles size={32} className="text-[#9cf0ff]" />
            </div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white">More for you?</h3>
              <p className="text-blue-100/60 text-sm mt-2 px-4 leading-relaxed">Let our AI match your specific profile with 1000+ global opportunities.</p>
            </div>
            <Button className="w-full bg-[#9cf0ff] hover:bg-[#00daf3] text-[#001e40] font-black rounded-xl relative z-10 shadow-lg active:scale-95 transition-all">
              Refine AI Match
            </Button>
          </motion.div>
        </section>

        {/* Pagination */}
        <footer className="mt-12 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Showing 5 of 142 Scholarships</p>
          <div className="flex gap-2">
            <PaginationButton label="Previous" disabled />
            <PaginationButton label="1" active />
            <PaginationButton label="2" />
            <PaginationButton label="3" />
            <span className="px-2 text-slate-300">...</span>
            <PaginationButton label="24" />
            <PaginationButton label="Next" />
          </div>
        </footer>
      </main>
    </div>
  )
}

function ScholarshipCard({ title, description, type, amount, deadline, criteria, image, icon }: any) {
  return (
    <Card className="flex flex-col group border-none shadow-sm hover:shadow-2xl transition-all duration-500 bg-white rounded-3xl overflow-hidden">
      <CardHeader className="flex flex-row items-start justify-between pb-4">
        <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100 group-hover:scale-110 transition-transform">
          {image ? <img src={image} className="w-8 h-8 rounded-sm object-cover" /> : icon}
        </div>
        <Badge variant="outline" className="rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest border-slate-100 text-slate-400">
          {type}
        </Badge>
      </CardHeader>
      <CardContent className="flex-1 space-y-4">
        <div>
          <CardTitle className="text-xl font-bold text-[#001e40] group-hover:text-blue-600 transition-colors">{title}</CardTitle>
          <p className="text-sm text-slate-500 mt-2 leading-relaxed line-clamp-2">{description}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50/50 rounded-2xl">
          <div>
            <p className="text-[8px] font-black text-slate-300 uppercase tracking-widest mb-1">Amount</p>
            <p className="text-xs font-bold text-[#006875]">{amount}</p>
          </div>
          <div>
            <p className="text-[8px] font-black text-slate-300 uppercase tracking-widest mb-1">Deadline</p>
            <p className={`text-xs font-bold ${deadline.includes('Feb') ? 'text-rose-500' : 'text-[#001e40]'}`}>{deadline}</p>
          </div>
        </div>

        <div className="space-y-2">
          {criteria.map((c: string, idx: number) => (
            <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-600">
              <CheckCircle size={14} className="text-[#00daf3]" />
              {c}
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-2 pt-4">
        <Button className="w-full bg-[#001e40] hover:bg-[#003366] text-white rounded-xl font-bold h-12 shadow-md">Apply Now</Button>
        <Button variant="ghost" className="w-full text-slate-500 hover:text-[#001e40] hover:bg-slate-50 rounded-xl h-10 text-xs font-bold">View Details</Button>
      </CardFooter>
    </Card>
  )
}

function PaginationButton({ label, active = false, disabled = false }: { label: string, active?: boolean, disabled?: boolean }) {
  return (
    <Button 
      variant={active ? "default" : "outline"} 
      disabled={disabled}
      className={`h-10 px-4 rounded-xl font-bold transition-all ${
        active 
          ? "bg-[#001e40] text-white shadow-lg" 
          : "bg-white border-slate-100 text-slate-500 hover:border-blue-200"
      }`}
    >
      {label}
    </Button>
  )
}
