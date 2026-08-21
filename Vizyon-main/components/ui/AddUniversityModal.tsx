"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { PlusCircle, Building2, MapPin, BookOpen, Calendar, DollarSign, FileText, CheckCircle2 } from "lucide-react"

import { UniversityCardData } from "@/components/ui/UniversityCard"

interface AddUniversityModalProps {
  isOpen: boolean
  onClose: () => void
  onAddUniversity?: (universityData: UniversityCardData) => void
}

export function AddUniversityModal({ isOpen, onClose, onAddUniversity }: AddUniversityModalProps) {
  const [name, setName] = useState("")
  const [location, setLocation] = useState("Istanbul, Turkey")
  const [type, setType] = useState("Public")
  const [program, setProgram] = useState("")
  const [intakeSeason, setIntakeSeason] = useState("Fall 2024")
  const [tuition, setTuition] = useState("")
  const [notes, setNotes] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return

    const newUniversity = {
      id: `custom-${Date.now()}`,
      name: name.trim(),
      location,
      type,
      programs: program ? [program] : ["General Program"],
      tuition: tuition ? `$${tuition} / yr` : "Tuition N/A",
      ranking: "User Added",
      match: "90%",
      featured: false,
      scholarship: false,
      intakeSeason,
      notes,
    }

    if (onAddUniversity) {
      onAddUniversity(newUniversity)
    }

    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setName("")
      setProgram("")
      setTuition("")
      setNotes("")
      onClose()
    }, 1000)
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-xl bg-white rounded-[36px] border border-slate-100 p-0 overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-[#001e40] p-8 text-white relative overflow-hidden">
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white shrink-0">
              <Building2 size={22} />
            </div>
            <div>
              <DialogTitle className="text-2xl font-black text-white tracking-tight">
                Add University Manually
              </DialogTitle>
              <DialogDescription className="text-slate-300 text-xs mt-0.5 font-medium">
                Add a university to your personal application shortlist & planner.
              </DialogDescription>
            </div>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {submitted ? (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                <CheckCircle2 size={32} />
              </div>
              <h4 className="text-xl font-black text-[#001e40]">University Added!</h4>
              <p className="text-xs text-slate-500">Saved to your personal shortlist and planner.</p>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {/* University Name */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">
                    University Name *
                  </label>
                  <div className="relative">
                    <Building2 size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <Input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Middle East Technical University (METU)"
                      className="h-12 pl-11 bg-slate-50 border-slate-100 rounded-2xl font-bold text-[#001e40]"
                    />
                  </div>
                </div>

                {/* Location & Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">
                      City / Location
                    </label>
                    <div className="relative">
                      <MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <Input
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g. Ankara, Turkey"
                        className="h-12 pl-11 bg-slate-50 border-slate-100 rounded-2xl font-bold text-[#001e40]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">
                      Institution Type
                    </label>
                    <Select value={type} onValueChange={(val) => val && setType(val)}>
                      <SelectTrigger className="h-12 bg-slate-50 border-slate-100 rounded-2xl font-bold text-[#001e40]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Public">Public State University</SelectItem>
                        <SelectItem value="Private">Private Non-Profit</SelectItem>
                        <SelectItem value="International">International Campus</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Program & Intake */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">
                      Target Program / Department
                    </label>
                    <div className="relative">
                      <BookOpen size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <Input
                        value={program}
                        onChange={(e) => setProgram(e.target.value)}
                        placeholder="e.g. Computer Science B.S."
                        className="h-12 pl-11 bg-slate-50 border-slate-100 rounded-2xl font-bold text-[#001e40]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">
                      Target Intake
                    </label>
                    <Select value={intakeSeason} onValueChange={(val) => val && setIntakeSeason(val)}>
                      <SelectTrigger className="h-12 bg-slate-50 border-slate-100 rounded-2xl font-bold text-[#001e40]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Fall 2024">Fall 2024</SelectItem>
                        <SelectItem value="Spring 2025">Spring 2025</SelectItem>
                        <SelectItem value="Fall 2025">Fall 2025</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Est. Tuition */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">
                    Estimated Annual Tuition ($ USD)
                  </label>
                  <div className="relative">
                    <DollarSign size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <Input
                      type="number"
                      value={tuition}
                      onChange={(e) => setTuition(e.target.value)}
                      placeholder="e.g. 4500"
                      className="h-12 pl-11 bg-slate-50 border-slate-100 rounded-2xl font-bold text-[#001e40]"
                    />
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">
                    Personal Notes & Deadlines
                  </label>
                  <div className="relative">
                    <FileText size={16} className="absolute left-4 top-3 text-slate-400" />
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Application opens July 1st. Requires SAT Math min 700."
                      className="w-full pl-11 p-3 bg-slate-50 border border-slate-100 rounded-2xl font-medium text-xs text-[#001e40] focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>
              </div>

              {/* Form Footer */}
              <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                <Button type="button" variant="ghost" onClick={onClose} className="h-12 px-6 rounded-xl font-bold text-slate-500">
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="h-12 px-8 bg-[#001e40] hover:bg-[#003366] text-white rounded-xl font-black shadow-lg gap-2 active:scale-95 transition-all"
                >
                  <PlusCircle size={18} /> Add to Shortlist
                </Button>
              </div>
            </>
          )}
        </form>
      </DialogContent>
    </Dialog>
  )
}
