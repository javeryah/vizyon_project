"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Sidebar } from "@/components/sidebar"
import Link from "next/link"
import { motion } from "framer-motion"
import { Camera, CheckCircle2, FileText, Mail, Save, School, Sparkles } from "lucide-react"
import { NavigateFunction } from "@/lib/types"

export default function ProfilingPage({ onNavigate }: { onNavigate: NavigateFunction }) {
  return (
    <div className="flex min-h-screen bg-[#f7f9fb]">
      <Sidebar currentScreen="profile" onNavigate={onNavigate} />

      {/* Main Content */}
      <main className="flex-1 ml-64 p-10 max-w-7xl mx-auto w-full">
        <header className="mb-12 flex justify-between items-end">
          <div>
            <h2 className="text-4xl font-black text-[#001e40] tracking-tight">Student Profile</h2>
            <p className="text-slate-500 mt-2 font-medium">Keep your academic profile updated for better AI matches.</p>
          </div>
          <Button className="bg-[#001e40] hover:bg-[#003366] text-white rounded-2xl h-12 px-8 font-bold shadow-lg flex gap-2 active:scale-95 transition-all">
            <Save size={20} />
            Save Profile
          </Button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Personal & Academic Info */}
          <div className="lg:col-span-8 space-y-10">
            {/* Profile Hero Card */}
            <div className="bg-white p-10 rounded-[40px] border border-slate-50 shadow-sm flex flex-col md:flex-row items-center gap-10">
              <div className="relative group">
                <Avatar className="w-32 h-32 border-4 border-slate-50 shadow-xl">
                  <AvatarImage src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYnHvEZ8qwC_0lEw_jTW-2dqTMhj8sDSmuMbMv9i1ay0yedpzoNclGJjwcDQDG_xQKtC4t2HFnMUqsr571YflcZPCnkGG-au1xo6kh0nmIzCIavm33eZHd46cQW7EPX0qFiuSWAfuR8KPjY-AnofiGlI7y_w2Vhv8CpUTqx0CEzEvqC6anqUpHPMV-HtwzFZxlqjXxMLt6evBVBLsLHpQ0PZGnz4Biij84-YfSudUXNzH3URcF3nY4ItLovR0V2SsD3y5G3odKHwE" />
                  <AvatarFallback>AJ</AvatarFallback>
                </Avatar>
                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                  <Camera className="text-white" size={24} />
                </div>
              </div>
              <div className="space-y-4 text-center md:text-left">
                <h3 className="text-3xl font-black text-[#001e40] tracking-tighter">Alex Johnson</h3>
                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                  <Badge className="bg-[#00e3fd]/10 text-[#006875] border-none font-bold rounded-full px-4 py-1.5">
                    Premium Applicant
                  </Badge>
                  <Badge variant="outline" className="text-slate-400 border-slate-100 rounded-full px-4 py-1.5 font-bold">
                    ID: VZ-29384
                  </Badge>
                </div>
              </div>
            </div>

            {/* Academic Information Form */}
            <div className="bg-white p-10 rounded-[40px] border border-slate-50 shadow-sm space-y-10">
              <h3 className="text-2xl font-black text-[#001e40] tracking-tight">Academic Background</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ProfileInput label="Current GPA" placeholder="3.85 / 4.00" icon={<TrendingUp size={18} />} />
                <ProfileInput label="SAT / ACT Score" placeholder="1480" icon={<School size={18} />} />
                <ProfileInput label="IELTS / TOEFL" placeholder="7.5" icon={<Mail size={18} />} />
                <ProfileInput label="High School" placeholder="St. Marys International" icon={<School size={18} />} />
              </div>

              <div className="pt-6 border-t border-slate-50">
                <h4 className="font-black text-[#001e40] text-lg mb-6">Interested Fields</h4>
                <div className="flex flex-wrap gap-3">
                  {["Computer Engineering", "Data Science", "Artificial Intelligence", "Economics"].map((tag) => (
                    <Badge key={tag} className="bg-slate-50 text-[#001e40] hover:bg-blue-50 border-none font-bold rounded-xl px-5 py-3 cursor-pointer transition-colors">
                      {tag}
                    </Badge>
                  ))}
                  <Button variant="ghost" className="rounded-xl border border-dashed border-slate-200 text-slate-400 font-bold px-5">
                    + Add Field
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: AI Analysis & Verification */}
          <div className="lg:col-span-4 space-y-10">
            {/* AI Verification Status */}
            <div className="bg-[#001e40] p-8 rounded-[40px] text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/20 blur-[60px] rounded-full -mr-12 -mt-12"></div>
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-2">
                  <Sparkles size={18} className="text-[#00e3fd]" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#00e3fd]">Verification Center</span>
                </div>
                <div className="space-y-4">
                  <VerifyItem label="Identity Verified" verified />
                  <VerifyItem label="Transcripts Uploaded" verified />
                  <VerifyItem label="Language Scores" pending />
                </div>
                <Button className="w-full bg-[#00e3fd] hover:bg-[#00daf3] text-[#001f24] font-black rounded-xl h-12 shadow-lg active:scale-95 transition-all">
                  Run Full Analysis
                </Button>
              </div>
            </div>

            {/* Resume Upload */}
            <div className="bg-white p-8 rounded-[40px] border border-slate-50 shadow-sm space-y-6">
              <h4 className="text-xl font-black text-[#001e40] tracking-tight">Documents</h4>
              <div className="p-6 border-2 border-dashed border-slate-100 rounded-[32px] flex flex-col items-center justify-center gap-3 hover:border-blue-200 transition-colors cursor-pointer group">
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-blue-500 group-hover:bg-blue-50 transition-all">
                  <FileText size={24} />
                </div>
                <p className="text-sm font-bold text-slate-500">Upload CV / Portfolio</p>
                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">PDF (MAX 5MB)</p>
              </div>
            </div>
          </div>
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

function ProfileInput({ label, placeholder, icon }: any) {
  return (
    <div className="space-y-3">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">{label}</label>
      <div className="relative group">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-hover:text-[#001e40] transition-colors">
          {icon}
        </div>
        <Input
          placeholder={placeholder}
          className="h-14 pl-12 bg-slate-50/50 border-slate-50 rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all font-bold text-[#001e40]"
        />
      </div>
    </div>
  )
}

function VerifyItem({ label, verified = false, pending = false }: any) {
  return (
    <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
      <span className="text-xs font-bold text-white/80">{label}</span>
      {verified ? (
        <CheckCircle2 size={16} className="text-[#00e3fd]" />
      ) : (
        <div className="w-4 h-4 rounded-full border-2 border-white/20" />
      )}
    </div>
  )
}

function TrendingUp({ size, className }: any) {
  return <Sparkles size={size} className={className} />
}
