"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { motion, AnimatePresence } from "framer-motion"
import { NavigateFunction } from "@/lib/types"
import { apiPost } from "@/lib/api"
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Globe2,
  BookOpen,
  Target,
  Sparkles,
  ChevronLeft,
  User,
} from "lucide-react"

const TOTAL_STEPS = 4

const FIELD_OPTIONS = [
  "Computer Engineering",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "Data Science",
  "Artificial Intelligence",
  "Medicine",
  "Business Administration",
  "Economics",
  "Architecture",
  "Law",
  "Psychology",
  "International Relations",
  "Biomedical Engineering",
]

const LANGUAGE_OPTIONS = ["IELTS", "TOEFL", "Duolingo English Test", "PTE Academic", "None yet"]

export default function ProfilingPage({ onNavigate }: { onNavigate: NavigateFunction }) {
  const [step, setStep] = useState(0)
  const [fields, setFields] = useState<string[]>([])
  const [form, setForm] = useState({
    fullName: "",
    country: "",
    educationLevel: "",
    gpa: "",
    sat: "",
    language: "",
    languageScore: "",
    degreeType: "",
    studyBudget: "",
  })

  const toggleField = (f: string) => {
    setFields((prev) =>
      prev.includes(f) ? prev.filter((x) => x !== f) : prev.length < 5 ? [...prev, f] : prev
    )
  }

  const update = (key: string, val: string) => setForm((p) => ({ ...p, [key]: val }))

  const canProceed = () => {
    if (step === 0) {
      return (
        form.fullName.trim() !== "" &&
        form.country !== "" &&
        form.educationLevel !== ""
      )
    }

    if (step === 1) {
      return form.gpa !== "" && form.language !== ""
    }

    if (step === 2) {
      return fields.length >= 1
    }

    if (step === 3) {
      return form.degreeType !== ""
    }

    return true
  }

  const next = async () => {
    // Move to the next step without saving anything yet
    if (step < TOTAL_STEPS - 1) {
      setStep((s) => s + 1)
      return
    }

    // Only save the profile on the final step
    try {
      const payload = {
        full_name: form.fullName,
        country: form.country,
        education_level: form.educationLevel,
        gpa: Number(form.gpa),
        sat: form.sat ? Number(form.sat) : null,
        language: form.language,
        language_score: form.languageScore,
        budget: form.studyBudget,
        interests: fields,
        preferred_program: form.degreeType,
        current_study: form.educationLevel,
      }

      console.log("Sending profile:", payload)

      await apiPost("/profile", payload)

      alert("Profile saved successfully!")
      onNavigate("dashboard")
    } catch (err) {
      console.error("Profile save error:", err)
      alert("Failed to save profile.")
    }
  }

  const back = () => setStep((s) => s - 1)

  const steps = [
    { label: "About You", icon: <User size={16} /> },
    { label: "Academics", icon: <GraduationCap size={16} /> },
    { label: "Interests", icon: <BookOpen size={16} /> },
    { label: "Goals", icon: <Target size={16} /> },
  ]

  return (
    <div className="min-h-screen bg-[#f7f9fb] flex flex-col relative overflow-hidden">
      {/* Background blobs */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute -top-[15%] -right-[10%] w-[700px] h-[700px] bg-blue-100/60 blur-[160px] rounded-full" />
        <div className="absolute bottom-0 -left-[10%] w-[500px] h-[500px] bg-cyan-100/40 blur-[130px] rounded-full" />
      </div>

      {/* Top nav */}
      <nav className="fixed top-0 w-full z-50 bg-[#f7f9fb]/80 backdrop-blur-xl border-b border-slate-200 px-6 py-4 flex justify-between items-center">
        <button
          onClick={() => onNavigate("landing")}
          className="text-2xl font-black text-[#001e40] tracking-tight"
        >
          VIZYON
        </button>

        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">
          Profile Setup
        </span>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center pt-28 pb-16 px-4">
        {/* Step indicator */}
        <div className="w-full max-w-xl mb-10">
          <div className="flex items-center gap-2 justify-center">
            {steps.map((s, i) => (
              <div key={i} className="flex items-center gap-2">
                <div
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-black transition-all ${
                    i === step
                      ? "bg-[#001e40] text-white shadow-lg scale-105"
                      : i < step
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {i < step ? <CheckCircle2 size={14} /> : s.icon}
                  <span className="hidden sm:inline">{s.label}</span>
                </div>

                {i < steps.length - 1 && (
                  <div
                    className={`h-0.5 w-6 rounded-full ${
                      i < step ? "bg-emerald-300" : "bg-slate-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <div className="mt-6 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#001e40] to-[#00e3fd] rounded-full"
              animate={{
                width: `${((step + 1) / TOTAL_STEPS) * 100}%`,
              }}
              transition={{
                duration: 0.5,
                ease: "easeInOut",
              }}
            />
          </div>

          <p className="text-center text-xs font-black text-slate-400 mt-3 uppercase tracking-widest">
            Step {step + 1} of {TOTAL_STEPS}
          </p>
        </div>

        {/* Card */}
        <div className="w-full max-w-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="bg-white/70 backdrop-blur-2xl rounded-[36px] border border-white shadow-[0_8px_48px_rgba(0,30,64,0.10)] p-10"
            >
              {step === 0 && <StepAbout form={form} update={update} />}

              {step === 1 && <StepAcademics form={form} update={update} />}

              {step === 2 && (
                <StepInterests
                  selected={fields}
                  toggle={toggleField}
                />
              )}

              {step === 3 && <StepGoals form={form} update={update} />}
            </motion.div>
          </AnimatePresence>

          {/* Navigation buttons */}
          <div className="flex justify-between items-center mt-8 gap-4">
            {step > 0 ? (
              <button
                onClick={back}
                className="flex items-center gap-2 text-sm font-black text-slate-400 hover:text-[#001e40] transition-colors"
              >
                <ChevronLeft size={18} /> Back
              </button>
            ) : (
              <div />
            )}

            <Button
              onClick={next}
              disabled={!canProceed()}
              className="h-14 px-10 bg-[#001e40] hover:bg-[#003366] disabled:opacity-40 text-white rounded-2xl font-black shadow-xl transition-all active:scale-95 flex items-center gap-3"
            >
              {step === TOTAL_STEPS - 1 ? (
                <>
                  <Sparkles size={18} /> Go to Dashboard
                </>
              ) : (
                <>
                  Continue <ArrowRight size={18} />
                </>
              )}
            </Button>
          </div>

          {/* Skip link */}
          <p className="text-center mt-6 text-xs font-bold text-slate-400">
            <button
              onClick={() => onNavigate("dashboard")}
              className="hover:text-[#001e40] underline underline-offset-4 decoration-slate-200 transition-colors"
            >
              Skip for now &mdash; I&apos;ll complete this later
            </button>
          </p>
        </div>
      </main>
    </div>
  )
}

/* ──────────────────────────────────────────────────── */
/* Step 1 — About You                                   */
/* ──────────────────────────────────────────────────── */

function StepAbout({
  form,
  update,
}: {
  form: Record<string, string>
  update: (k: string, v: string) => void
}) {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-[10px] font-black text-[#00a8c0] uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
          <User size={12} /> About You
        </p>

        <h2 className="text-3xl font-black text-[#001e40] tracking-tight">
          Let&apos;s get to know you
        </h2>

        <p className="text-slate-500 mt-2 font-medium text-sm">
          Help VIZYON AI personalise your university matches.
        </p>
      </div>

      <div className="space-y-6">
        <Field label="Full Name">
          <Input
            value={form.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            placeholder="e.g. Aiman Khan"
            className="h-13 bg-slate-50/50 border-slate-100 rounded-2xl font-bold text-[#001e40] focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all"
          />
        </Field>

        <Field label="Country of Origin">
          <Select
            value={form.country}
            onValueChange={(v) => update("country", v ?? "")}
          >
            <SelectTrigger className="h-13 bg-slate-50/50 border-slate-100 rounded-2xl font-bold text-[#001e40]">
              <SelectValue placeholder="Select your country" />
            </SelectTrigger>

            <SelectContent>
              {[
                "Pakistan",
                "Nigeria",
                "Azerbaijan",
                "Uzbekistan",
                "Kazakhstan",
                "Bangladesh",
                "Egypt",
                "Other",
              ].map((c) => (
                <SelectItem key={c} value={c.toLowerCase()}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>

        <Field label="Current Education Level">
          <Select
            value={form.educationLevel}
            onValueChange={(v) => update("educationLevel", v ?? "")}
          >
            <SelectTrigger className="h-13 bg-slate-50/50 border-slate-100 rounded-2xl font-bold text-[#001e40]">
              <SelectValue placeholder="Your current level" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="highschool">High School</SelectItem>
              <SelectItem value="undergraduate">Undergraduate</SelectItem>
              <SelectItem value="postgraduate">Postgraduate</SelectItem>
              <SelectItem value="phd">PhD</SelectItem>
            </SelectContent>
          </Select>
        </Field>
      </div>
    </div>
  )
}

/* ──────────────────────────────────────────────────── */
/* Step 2 — Academic Scores                             */
/* ──────────────────────────────────────────────────── */

function StepAcademics({
  form,
  update,
}: {
  form: Record<string, string>
  update: (k: string, v: string) => void
}) {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-[10px] font-black text-[#00a8c0] uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
          <GraduationCap size={12} /> Academics
        </p>

        <h2 className="text-3xl font-black text-[#001e40] tracking-tight">
          Your academic scores
        </h2>

        <p className="text-slate-500 mt-2 font-medium text-sm">
          These help our AI assess your competitiveness at Turkish universities.
        </p>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <Field label="GPA (out of 4.0)">
            <Input
              value={form.gpa}
              onChange={(e) => update("gpa", e.target.value)}
              placeholder="e.g. 3.75"
              className="h-13 bg-slate-50/50 border-slate-100 rounded-2xl font-bold text-[#001e40] focus:ring-2 focus:ring-blue-100 transition-all"
            />
          </Field>

          <Field label="SAT / ACT Score">
            <Input
              value={form.sat}
              onChange={(e) => update("sat", e.target.value)}
              placeholder="e.g. 1450"
              className="h-13 bg-slate-50/50 border-slate-100 rounded-2xl font-bold text-[#001e40] focus:ring-2 focus:ring-blue-100 transition-all"
            />
          </Field>
        </div>

        <Field label="English Proficiency Test">
          <Select
            value={form.language}
            onValueChange={(v) => update("language", v ?? "")}
          >
            <SelectTrigger className="h-13 bg-slate-50/50 border-slate-100 rounded-2xl font-bold text-[#001e40]">
              <SelectValue placeholder="Select your test" />
            </SelectTrigger>

            <SelectContent>
              {LANGUAGE_OPTIONS.map((l) => (
                <SelectItem key={l} value={l.toLowerCase()}>
                  {l}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>

        {form.language && form.language !== "none yet" && (
          <Field label="Test Score">
            <Input
              value={form.languageScore}
              onChange={(e) => update("languageScore", e.target.value)}
              placeholder={
                form.language === "ielts"
                  ? "e.g. 7.0"
                  : form.language === "toefl"
                  ? "e.g. 95"
                  : "Your score"
              }
              className="h-13 bg-slate-50/50 border-slate-100 rounded-2xl font-bold text-[#001e40] focus:ring-2 focus:ring-blue-100 transition-all"
            />
          </Field>
        )}
      </div>
    </div>
  )
}

/* ──────────────────────────────────────────────────── */
/* Step 3 — Fields of Interest                          */
/* ──────────────────────────────────────────────────── */

function StepInterests({
  selected,
  toggle,
}: {
  selected: string[]
  toggle: (f: string) => void
}) {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-[10px] font-black text-[#00a8c0] uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
          <BookOpen size={12} /> Interests
        </p>

        <h2 className="text-3xl font-black text-[#001e40] tracking-tight">
          What do you want to study?
        </h2>

        <p className="text-slate-500 mt-2 font-medium text-sm">
          Pick up to <strong>5 fields</strong>. We&apos;ll match you with the best programs.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        {FIELD_OPTIONS.map((f) => {
          const active = selected.includes(f)

          return (
            <motion.button
              key={f}
              onClick={() => toggle(f)}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2.5 rounded-2xl text-sm font-bold border transition-all ${
                active
                  ? "bg-[#001e40] text-white border-[#001e40] shadow-lg"
                  : "bg-slate-50 text-slate-600 border-slate-100 hover:bg-blue-50 hover:border-blue-200 hover:text-[#001e40]"
              }`}
            >
              {f}
            </motion.button>
          )
        })}
      </div>

      {selected.length > 0 && (
        <div className="pt-4 border-t border-slate-50">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">
            Selected ({selected.length}/5)
          </p>

          <div className="flex flex-wrap gap-2">
            {selected.map((f) => (
              <Badge
                key={f}
                className="bg-cyan-50 text-[#006875] border-none font-bold rounded-full px-4 py-1.5"
              >
                {f}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/* ──────────────────────────────────────────────────── */
/* Step 4 — Study Goals                                 */
/* ──────────────────────────────────────────────────── */

function StepGoals({
  form,
  update,
}: {
  form: Record<string, string>
  update: (k: string, v: string) => void
}) {
  const goals = [
    { key: "bachelor", label: "Bachelor's Degree", icon: "🎓" },
    { key: "master", label: "Master's Degree", icon: "📚" },
    { key: "phd", label: "PhD / Doctorate", icon: "🔬" },
    { key: "language", label: "Language Program", icon: "🌍" },
  ]

  const budgets = [
    { key: "under5k", label: "Under $5,000/yr" },
    { key: "5k-10k", label: "$5,000 – $10,000/yr" },
    { key: "10k-20k", label: "$10,000 – $20,000/yr" },
    { key: "scholarship", label: "Full Scholarship" },
  ]

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[10px] font-black text-[#00a8c0] uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
          <Target size={12} /> Goals
        </p>

        <h2 className="text-3xl font-black text-[#001e40] tracking-tight">
          What are you aiming for?
        </h2>

        <p className="text-slate-500 mt-2 font-medium text-sm">
          Final step! This fine-tunes your AI recommendations.
        </p>
      </div>

      <div className="space-y-6">
        <Field label="Degree Type">
          <div className="grid grid-cols-2 gap-3">
            {goals.map((g) => (
              <motion.button
                key={g.key}
                whileTap={{ scale: 0.97 }}
                onClick={() => update("degreeType", g.key)}
                className={`flex flex-col items-center gap-2 p-5 rounded-2xl border-2 font-bold text-sm transition-all ${
                  form.degreeType === g.key
                    ? "border-[#001e40] bg-[#001e40]/5 text-[#001e40]"
                    : "border-slate-100 bg-slate-50/50 text-slate-500 hover:border-blue-200"
                }`}
              >
                <span className="text-2xl">{g.icon}</span>

                {g.label}

                {form.degreeType === g.key && (
                  <CheckCircle2
                    size={14}
                    className="text-[#001e40] absolute top-3 right-3"
                  />
                )}
              </motion.button>
            ))}
          </div>
        </Field>

        <Field label="Annual Tuition Budget">
          <div className="grid grid-cols-2 gap-3">
            {budgets.map((b) => (
              <motion.button
                key={b.key}
                whileTap={{ scale: 0.97 }}
                onClick={() => update("studyBudget", b.key)}
                className={`p-4 rounded-2xl border-2 font-bold text-xs text-left transition-all ${
                  form.studyBudget === b.key
                    ? "border-[#001e40] bg-[#001e40]/5 text-[#001e40]"
                    : "border-slate-100 bg-slate-50/50 text-slate-500 hover:border-blue-200"
                }`}
              >
                {b.label}
              </motion.button>
            ))}
          </div>
        </Field>
      </div>
    </div>
  )
}

/* ──────────────────────────────────────────────────── */
/* Shared Field wrapper                                 */
/* ──────────────────────────────────────────────────── */

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">
        {label}
      </label>

      {children}
    </div>
  )
}