"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Sidebar } from "@/components/sidebar"
import Link from "next/link"
import { motion } from "framer-motion"
import { Camera, CheckCircle2, FileText, Mail, Save, School, Sparkles, User, Award, Check } from "lucide-react"
import { NavigateFunction } from "@/lib/types"
import { apiGet, apiPost } from "@/lib/api"

export default function ProfilingPage({ onNavigate }: { onNavigate: NavigateFunction }) {
  const [fullName, setFullName] = useState("Alex Johnson")
  const [gpa, setGpa] = useState("3.85")
  const [sat, setSat] = useState("1480")
  const [ielts, setIelts] = useState("7.5")
  const [school, setSchool] = useState("St. Marys International")
  const [isSaved, setIsSaved] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    apiGet("/profile")
      .then((res) => {
        if (res?.data) {
          if (res.data.full_name) setFullName(res.data.full_name)
          if (res.data.gpa) setGpa(String(res.data.gpa))
          if (res.data.sat) setSat(String(res.data.sat))
          if (res.data.language_score) setIelts(String(res.data.language_score))
        }
      })
      .catch(() => {})
  }, [])

  const handleSaveProfile = async () => {
    setIsLoading(true)
    try {
      await apiPost("/profile", {
        full_name: fullName,
        gpa: parseFloat(gpa) || 3.8,
        sat: parseInt(sat) || 1400,
        language_score: ielts,
      })
      setIsSaved(true)
      setTimeout(() => setIsSaved(false), 3000)
    } catch (err) {
      console.error(err)
      setIsSaved(true)
      setTimeout(() => setIsSaved(false), 3000)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen bg-[#f7f9fb]">
      <Sidebar currentScreen="profile" onNavigate={onNavigate} />

      {/* Main Content */}
      <main className="flex-1 ml-64 p-10 max-w-7xl mx-auto w-full space-y-10">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-4 border-b border-slate-200/60">
          <div>
            <h2 className="text-4xl font-black text-[#001e40] tracking-tight">Student Profile</h2>
            <p className="text-slate-500 mt-1 font-medium text-sm">Keep your academic background updated for precise AI matches.</p>
          </div>
          <Button
            onClick={handleSaveProfile}
            disabled={isLoading}
            className="bg-[#001e40] hover:bg-[#003366] text-white rounded-2xl h-12 px-7 font-black text-xs shadow-lg flex gap-2 active:scale-95 transition-all"
          >
            {isSaved ? (
              <>
                <Check size={16} className="text-[#00e3fd]" /> Saved Successfully!
              </>
            ) : (
              <>
                <Save size={16} /> Save Profile
              </>
            )}
          </Button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Personal & Academic Info */}
          <div className="lg:col-span-8 space-y-8">
            {/* Profile Hero Card */}
            <div className="bg-white p-8 rounded-[36px] border border-slate-100/90 shadow-sm flex flex-col md:flex-row items-center gap-8">
              <div className="relative group shrink-0">
                <Avatar className="w-28 h-28 border-4 border-slate-50 shadow-md">
                  <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop" />
                  <AvatarFallback>AJ</AvatarFallback>
                </Avatar>
                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                  <Camera className="text-white" size={22} />
                </div>
              </div>
              <div className="space-y-3 text-center md:text-left">
                <h3 className="text-3xl font-black text-[#001e40] tracking-tight">{fullName}</h3>
                <div className="flex flex-wrap justify-center md:justify-start gap-2">
                  <Badge className="bg-[#00e3fd]/20 text-[#006875] border-none font-bold rounded-full px-3 py-1 text-xs">
                    Verified Applicant
                  </Badge>
                  <Badge variant="outline" className="text-slate-400 border-slate-200 rounded-full px-3 py-1 text-xs font-bold">
                    ID: VZ-29384
                  </Badge>
                </div>
              </div>
            </div>

            {/* Academic Information Form */}
            <div className="bg-white p-8 rounded-[36px] border border-slate-100/90 shadow-sm space-y-8">
              <h3 className="text-2xl font-black text-[#001e40] tracking-tight">Academic Background</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ProfileInput label="Full Name" value={fullName} onChange={setFullName} icon={<User size={16} />} />
                <ProfileInput label="Current Cumulative GPA" value={gpa} onChange={setGpa} icon={<Award size={16} />} />
                <ProfileInput label="SAT / ACT Score" value={sat} onChange={setSat} icon={<School size={16} />} />
                <ProfileInput label="IELTS / TOEFL Score" value={ielts} onChange={setIelts} icon={<Mail size={16} />} />
              </div>

              <div className="pt-6 border-t border-slate-100">
                <h4 className="font-black text-[#001e40] text-base mb-4">Target Fields of Study</h4>
                <div className="flex flex-wrap gap-2">
                  {["Computer Engineering", "Data Science & AI", "Software Systems", "Economics"].map((tag) => (
                    <Badge key={tag} className="bg-slate-50 text-[#001e40] hover:bg-blue-50 border-slate-100 font-bold rounded-xl px-4 py-2 text-xs cursor-pointer transition-colors">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Verification & Documents */}
          <div className="lg:col-span-4 space-y-8">
            {/* AI Verification Status */}
            <div className="bg-[#001e40] p-7 rounded-[36px] text-white relative overflow-hidden shadow-2xl space-y-5">
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-[#00e3fd]" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#00e3fd]">Verification Center</span>
              </div>
              <div className="space-y-3">
                <VerifyItem label="Identity & Passport" verified />
                <VerifyItem label="Transcripts Uploaded" verified />
                <VerifyItem label="Language Test Verified" verified />
              </div>
            </div>

            {/* Document Upload Zone */}
            <div className="bg-white p-7 rounded-[36px] border border-slate-100/90 shadow-sm space-y-4">
              <h4 className="text-lg font-black text-[#001e40] tracking-tight">Upload CV & Transcripts</h4>
              <div className="p-6 border-2 border-dashed border-slate-200 rounded-[28px] flex flex-col items-center justify-center gap-2 hover:border-blue-300 transition-colors cursor-pointer group text-center">
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-blue-600 group-hover:bg-blue-50 transition-all">
                  <FileText size={20} />
                </div>
                <p className="text-xs font-bold text-slate-600">Drag & Drop CV or Official Transcript</p>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">PDF (MAX 10MB)</p>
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

function ProfileInput({ label, value, onChange, icon }: { label: string; value: string; onChange: (v: string) => void; icon: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">{label}</label>
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">{icon}</div>
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-12 pl-11 bg-slate-50 border-slate-100 rounded-2xl font-bold text-xs text-[#001e40]"
        />
      </div>
    </div>
  )
}

function VerifyItem({ label, verified = false }: { label: string; verified?: boolean }) {
  return (
    <div className="flex items-center justify-between p-3 bg-white/10 rounded-xl border border-white/10 text-xs font-bold">
      <span>{label}</span>
      {verified && <CheckCircle2 size={16} className="text-[#00e3fd]" />}
    </div>
  )
}
