"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { LayoutDashboard, GraduationCap, Sparkles, FileText, Calendar, Settings, HelpCircle, LogOut, Locate, MapPin, Star, Bookmark, ArrowLeftRight, Search, ChevronRight, Globe, CheckCircle, Verified, History, User, Building, Landmark, Rocket, AlarmClock, DollarSign, BookOpen, BrainCircuit } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Sidebar } from "@/components/sidebar"
import { NavigateFunction } from "@/lib/types"

export default function UniversityDetailsPage({ id, onNavigate }: { id: string | null, onNavigate?: NavigateFunction }) {
  return (
    <div className="flex min-h-screen bg-[#f7f9fb]">
      <Sidebar currentScreen="university-detail" onNavigate={onNavigate} />

      {/* Main Content */}
      <main className="flex-1 ml-64 min-h-screen relative">
        {/* Hero Banner */}
        <section className="relative h-[440px] w-full overflow-hidden">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTltCfbmstZ5yJvC0suj_IdhfA8o6pWFYHDV0nrSjEU_Qgpb8rOALXef5PC8_Ov9yth5abeh1l0Qrw7SEV6RorD-YtRbXRNpOm6wPEnNfe2VPeY4QPR62MRPNKRaJdIzSLqcNyktikP2pg68BLqDbz0Lh6_AR0C0OqCOW458NJBALmQFPSMq9XxzMq4msOdCPHcQDUBSjgz5dRiavLqHIANFWvVtPHBtBDwTaU_uuP9kRLT0FLKI9dXONXX34mJJoIsWNIVjN3Uuw" 
            alt="University Campus"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#001e40] via-[#001e40]/40 to-transparent flex flex-col justify-end p-10">
            <div className="max-w-7xl mx-auto w-full">
              <div className="flex items-center gap-3 mb-6">
                <Badge className="bg-[#00e3fd] text-[#001f24] hover:bg-[#00e3fd] font-black px-4 py-1.5 rounded-full shadow-lg">#1 in Turkey</Badge>
                <Badge variant="outline" className="bg-white/10 backdrop-blur-md text-white border-white/20 font-bold px-4 py-1.5 rounded-full flex items-center gap-2">
                  <MapPin size={14} />
                  Istanbul, Turkey
                </Badge>
              </div>
              <div className="flex flex-col md:flex-row justify-between items-end gap-8">
                <div className="space-y-2">
                  <h2 className="text-6xl font-black text-white tracking-tighter">Koç University</h2>
                  <p className="text-xl text-white/80 max-w-2xl leading-relaxed">A globally recognized center of excellence in education and research, fostering the next generation of visionary leaders.</p>
                </div>
                <div className="flex gap-4 mb-2">
                  <Button variant="outline" className="bg-white text-[#001e40] hover:bg-slate-50 h-12 px-6 rounded-xl font-bold border-none shadow-xl flex gap-2">
                    <ArrowLeftRight size={18} />
                    Compare
                  </Button>
                  <Button className="bg-[#9cf0ff] text-[#001f24] hover:bg-[#00daf3] h-12 px-6 rounded-xl font-bold shadow-xl flex gap-2 active:scale-95 transition-all">
                    <Bookmark size={18} />
                    Save
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tab Navigation */}
        <nav className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-10">
          <div className="max-w-7xl mx-auto">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="h-20 bg-transparent border-none gap-8 overflow-x-auto scroll-hide">
                <TabItem value="overview">Overview</TabItem>
                <TabItem value="programs">Programs</TabItem>
                <TabItem value="eligibility">Eligibility</TabItem>
                <TabItem value="tuition">Tuition & Costs</TabItem>
                <TabItem value="campus">Campus Life</TabItem>
              </TabsList>
            </Tabs>
          </div>
        </nav>

        {/* Page Grid */}
        <div className="max-w-7xl mx-auto px-10 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-10">
            {/* Overview Section */}
            <section id="overview" className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm space-y-8">
              <h3 className="text-2xl font-bold text-[#001e40]">University Overview</h3>
              <p className="text-slate-500 leading-relaxed text-lg">
                Koç University is a non-profit private university in Istanbul, Turkey. Ranked as the top university in Turkey and among the world&apos;s best, it offers a liberal-arts-inspired curriculum across diverse disciplines. With its state-of-the-art campus in Sarıyer and a strong commitment to research and internationalization, Koç provides an unparalleled academic environment.
              </p>
              
              <div className="grid grid-cols-3 gap-6 py-8 border-y border-slate-50">
                <StatCard label="QS World Rank" value="#431" />
                <StatCard label="Total Students" value="7,500+" />
                <StatCard label="Intl. Students" value="12%" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="h-64 overflow-hidden rounded-2xl relative group">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUSN_-FBVcyg7TCKenHSPskZVl3SJkXCL3ECgxPbfTfvKTwIdrci00bnpEuhfx_NYlHJfuaHt1ZddVMAsNejYP-rBObNj1cWOeSVyrvxuPJ4dmsPT-JqrIb9nnde35zbFfeERNhPhL8I-hlfxSf7cP9hgmkWD8LvcYo7nz4t8RuO81pY80wxIhiG0PXbX7KZej-xeIuIcT0OTk-TU3S-x0d-kzyz2ueXP8-wxdjGSLhj7RA3suitaBuU8jLfR7YWIKGkBbon_R1eI" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="grid grid-rows-2 gap-4">
                  <div className="h-[124px] overflow-hidden rounded-2xl relative group">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvlPnSKTCd0lVghVJFIHB5RHupCSmoZn-m8YlBwDtlp_FNzPZHxsYwfQhXZWaABuEk8F_FYiw4AnjRkA3rbspN5IgfdCoMohPmsGIjMImo9VzrEZT8pTLPeYEWLPfEa7zWZGsCvAW0IKJpDgcPDUncHB7gmJdmGosIWg-7BfGbzQvZ_U7nk3EfZcZzWMunHMV5TfkpPkxuWXilEfLn2H0MWP_vkPKlZ5FC3K7D77yKPltJ9jLfdM6iZJuF4TM5msnNlcwwt1eAYEc" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="h-[124px] overflow-hidden rounded-2xl relative group">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDC1r81fo94s2RrUPHlwBOOpVEBEpEh9KKfw6YkiXElIzPhe_1zxnbRv_mwHPYdUAjuJCJDPYibpwjL2qy64v1IDW_YrEomXf4qo7bSeZepn1EsDBShiQgoiXm3whyNzOl3E6glqic-JiKf-jRHUUYx17OZSTX0y6fn4Q-vMGbCmh4OInbTtOimLkGBUoYVMzAMyzNgpqsVRdZA25jq65o7caIloAuk8cBTbYryACaSxqNmjuAZKQBVJ4VeUrwHBf7Q8Cdc_Un4kK0" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                </div>
              </div>
            </section>

            {/* Programs Section */}
            <section id="programs" className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm space-y-8">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold text-[#001e40]">Available Programs</h3>
                <div className="relative w-64">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <Input className="h-10 pl-10 bg-slate-50 border-none rounded-xl" placeholder="Search programs..." />
                </div>
              </div>
              
              <div className="space-y-3">
                <ProgramItem 
                  title="Computer Engineering" 
                  details="4 Years · English · B.S." 
                  icon={<BookOpen className="text-blue-600" />} 
                  bg="bg-blue-50" 
                />
                <ProgramItem 
                  title="Economics & Finance" 
                  details="4 Years · English · B.A." 
                  icon={<DollarSign className="text-emerald-600" />} 
                  bg="bg-emerald-50" 
                />
                <ProgramItem 
                  title="Psychology" 
                  details="4 Years · English · B.A." 
                  icon={<User className="text-purple-600" />} 
                  bg="bg-purple-50" 
                />
              </div>
              <Button variant="outline" className="w-full h-14 border-slate-100 text-slate-500 hover:text-[#001e40] rounded-xl font-bold text-sm">View All 42 Programs</Button>
            </section>
          </div>

          {/* Sidebar Area */}
          <div className="lg:col-span-4 space-y-8">
            {/* AI Compatibility */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#001e40] p-8 rounded-3xl text-white relative overflow-hidden shadow-2xl"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/20 blur-[60px] rounded-full -mr-12 -mt-12"></div>
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-2">
                  <BrainCircuit size={18} className="text-[#00e3fd]" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#00e3fd]">VIZYON COMPATIBILITY</span>
                </div>
                
                <div className="flex items-center justify-between gap-6">
                  <div className="relative w-24 h-24 shrink-0">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="48" cy="48" r="42" stroke="rgba(255,255,255,0.1)" strokeWidth="6" fill="transparent" />
                      <motion.circle 
                        initial={{ strokeDashoffset: 264 }}
                        animate={{ strokeDashoffset: 15 }}
                        transition={{ duration: 2, delay: 0.5 }}
                        cx="48" cy="48" r="42" stroke="#00e3fd" strokeWidth="6" strokeDasharray="264" fill="transparent" 
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center font-black text-2xl">94%</div>
                  </div>
                  <div>
                    <p className="text-sm font-black text-[#00e3fd]">Excellent Fit</p>
                    <p className="text-xs text-white/60 leading-relaxed mt-1">Strong match with your GPA and career goals in AI.</p>
                  </div>
                </div>

                <Button className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-xl h-12 font-bold backdrop-blur-xl transition-all">
                  Full Analysis Report
                </Button>
              </div>
            </motion.div>

            {/* Actions Card */}
            <div className="sticky top-28 space-y-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl space-y-4">
                <Button className="w-full h-14 bg-[#001e40] hover:bg-[#003366] text-white rounded-xl font-bold gap-3 shadow-lg active:scale-95 transition-all">
                  <Rocket size={20} />
                  Start Application
                </Button>
                <Button variant="outline" className="w-full h-14 border-slate-100 bg-slate-50/50 hover:bg-slate-50 text-slate-700 rounded-xl font-bold gap-3 transition-all">
                  <Calendar size={20} />
                  Add to Planner
                </Button>
              </div>

              {/* Deadlines */}
              <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Critical Deadlines</h4>
                <div className="space-y-6">
                  <DeadlineItem month="JUL" day="15" title="Fall Regular Cycle" status="Closing in 12 days" urgent />
                  <DeadlineItem month="AUG" day="01" title="Scholarship Priority" status="Fall Semester" />
                </div>
              </div>

              {/* Career Stats */}
              <div className="bg-emerald-50 p-8 rounded-3xl border border-emerald-100/50 space-y-6">
                <h4 className="text-[10px] font-black text-emerald-700/60 uppercase tracking-widest">Career Outlook</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-emerald-900/60">Employment Rate</span>
                    <span className="text-lg font-black text-[#001e40]">94%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-emerald-900/60">Avg. Salary</span>
                    <span className="text-lg font-black text-[#001e40]">$55k+</span>
                  </div>
                  <div className="pt-4 border-t border-emerald-100 flex items-center gap-3">
                    <Landmark size={16} className="text-emerald-600" />
                    <span className="text-[10px] font-black text-emerald-900/40 uppercase tracking-tight italic">Top Recruiter: Koc Holding</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="w-full bg-[#001e40] text-white p-16 mt-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="space-y-4">
              <h3 className="text-3xl font-black tracking-tighter">VIZYON</h3>
              <p className="text-white/40 text-sm">© 2024 VIZYON AI Intelligence. Empowering global education.</p>
            </div>
            <div className="flex flex-wrap gap-x-12 gap-y-6 text-xs font-black uppercase tracking-widest text-white/60">
              <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms</Link>
              <Link href="#" className="hover:text-white transition-colors">Support</Link>
              <Link href="#" className="hover:text-white transition-colors">Partners</Link>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}

function SidebarLink({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <Link href="#" className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
      active 
        ? "bg-[#001e40] text-white shadow-md" 
        : "text-slate-500 hover:bg-slate-50 hover:text-[#001e40]"
    }`}>
      {icon}
      {label}
    </Link>
  )
}

function TabItem({ value, children }: { value: string, children: React.ReactNode }) {
  return (
    <TabsTrigger 
      value={value} 
      className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#00e3fd] data-[state=active]:text-[#001e40] rounded-none px-0 text-sm font-bold text-slate-500 hover:text-[#001e40] transition-all"
    >
      {children}
    </TabsTrigger>
  )
}

function StatCard({ label, value }: { label: string, value: string }) {
  return (
    <div className="bg-slate-50/50 p-6 rounded-2xl text-center space-y-1">
      <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{label}</p>
      <p className="text-2xl font-black text-[#001e40]">{value}</p>
    </div>
  )
}

function ProgramItem({ title, details, icon, bg }: { title: string, details: string, icon: React.ReactNode, bg: string }) {
  return (
    <div className="flex items-center justify-between p-5 rounded-2xl border border-slate-50 hover:border-blue-100 hover:bg-blue-50/20 group cursor-pointer transition-all">
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center`}>
          {icon}
        </div>
        <div>
          <p className="font-bold text-[#001e40]">{title}</p>
          <p className="text-xs text-slate-400 font-medium">{details}</p>
        </div>
      </div>
      <ChevronRight size={18} className="text-slate-200 group-hover:text-blue-500 transition-all" />
    </div>
  )
}

function DeadlineItem({ month, day, title, status, urgent = false }: { month: string, day: string, title: string, status: string, urgent?: boolean }) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-16 h-16 bg-slate-50 rounded-2xl flex flex-col items-center justify-center border border-slate-100">
        <span className="text-[10px] font-black text-slate-300 tracking-widest">{month}</span>
        <span className="text-xl font-black text-[#001e40]">{day}</span>
      </div>
      <div>
        <p className="font-bold text-[#001e40] text-sm">{title}</p>
        <p className={`text-[10px] font-black uppercase tracking-tight flex items-center gap-1 mt-1 ${urgent ? 'text-rose-500' : 'text-slate-400'}`}>
          {urgent && <AlarmClock size={12} />}
          {status}
        </p>
      </div>
    </div>
  )
}
