"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Eye, EyeOff, ArrowRight, AlertCircle } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { NavigateFunction } from "@/lib/types"
import { apiPost, setToken } from "@/lib/api"

export default function SignupPage({ onNavigate }: { onNavigate?: NavigateFunction }) {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    country: "",
    educationLevel: "",
    terms: false
  })
  
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    if (!formData.fullName || !formData.email || !formData.password || !formData.confirmPassword || 
        !formData.country || !formData.educationLevel) {
      setError("Please fill in all required fields.")
      setIsLoading(false)
      return
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address.")
      setIsLoading(false)
      return
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters long.")
      setIsLoading(false)
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.")
      setIsLoading(false)
      return
    }

    if (!formData.terms) {
      setError("You must agree to the Terms and Privacy Policy.")
      setIsLoading(false)
      return
    }

    try {
      await apiPost("/register", {
        email: formData.email,
        password: formData.password,
      })

      const loginData = await apiPost("/login", {
        email: formData.email,
        password: formData.password,
      })

      setToken(loginData.access_token)
      if (onNavigate) onNavigate("login")
    } catch (err: unknown) {
      setError((err as Error).message || "Registration failed.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleSignup = () => {
    alert("Google Sign-up is coming soon!\nWe will connect it properly shortly.")
  }

  return (
    <div className="min-h-screen bg-[#f7f9fb] text-[#191c1e] selection:bg-blue-100 selection:text-blue-900 relative overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-[#f7f9fb]/80 backdrop-blur-xl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <button onClick={() => onNavigate && onNavigate("landing")} className="text-2xl font-bold text-[#001e40] tracking-tight">VIZYON</button>
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => onNavigate && onNavigate("landing")} className="text-sm font-semibold text-slate-500 hover:text-[#001e40] transition-colors">Discover</button>
            <button onClick={() => onNavigate && onNavigate("universities")} className="text-sm font-semibold text-slate-500 hover:text-[#001e40] transition-colors">Universities</button>
            <button onClick={() => onNavigate && onNavigate("scholarships")} className="text-sm font-semibold text-slate-500 hover:text-[#001e40] transition-colors">Scholarships</button>
          </div>
          <Button 
            variant="outline" 
            className="border-[#001e40] text-[#001e40] hover:bg-[#001e40] hover:text-white transition-all"
            onClick={() => onNavigate && onNavigate("login")}
          >
            Log In
          </Button>
        </div>
      </nav>

      <main className="min-h-screen flex items-center justify-center pt-24 pb-12 px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-2xl"
        >
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-[#001e40] mb-2">Create your account</h1>
            <p className="text-slate-500">Empowering your academic journey in Turkey with AI.</p>
          </div>

          <div className="bg-white/70 backdrop-blur-2xl p-8 md:p-12 rounded-[32px] border border-white shadow-[0_8px_32px_rgba(0,30,64,0.08)]">
            
            {/* Google Signup Button - Original Style */}
            <Button
              variant="outline"
              className="w-full h-12 rounded-xl border-slate-200 text-[#191c1e] hover:bg-slate-50 transition-all gap-3 mb-8"
              onClick={handleGoogleSignup}
            >
              <img
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                alt="Google"
                className="w-5 h-5"
              />
              Continue with Google
            </Button>

            <div className="relative mb-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-100"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase tracking-widest text-slate-400 font-bold">
                <span className="bg-white px-4">or sign up with email</span>
              </div>
            </div>

            <form onSubmit={handleSignup} className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
              {error && (
                <div className="md:col-span-2 p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-3 text-rose-600 text-sm font-bold">
                  <AlertCircle size={18} />
                  {error}
                </div>
              )}

              {/* Rest of your form remains same */}
              <div className="md:col-span-2">
                <label className="text-sm font-bold text-[#001e40] mb-2 block uppercase tracking-wider text-[10px]">Full Name</label>
                <Input 
                  className="h-12 bg-slate-50/50 border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all" 
                  placeholder="Enter your full name" 
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-bold text-[#001e40] mb-2 block uppercase tracking-wider text-[10px]">Email Address</label>
                <Input 
                  className="h-12 bg-slate-50/50 border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all" 
                  placeholder="name@example.com" 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div className="relative">
                <label className="text-sm font-bold text-[#001e40] mb-2 block uppercase tracking-wider text-[10px]">Password</label>
                <div className="relative">
                  <Input 
                    className="h-12 bg-slate-50/50 border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all pr-12" 
                    placeholder="••••••••" 
                    type={showPassword ? "text" : "password"} 
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#001e40] transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="relative">
                <label className="text-sm font-bold text-[#001e40] mb-2 block uppercase tracking-wider text-[10px]">Confirm Password</label>
                <div className="relative">
                  <Input 
                    className="h-12 bg-slate-50/50 border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all pr-12" 
                    placeholder="••••••••" 
                    type={showConfirmPassword ? "text" : "password"} 
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#001e40] transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-bold text-[#001e40] mb-2 block uppercase tracking-wider text-[10px]">Country of Origin</label>
                <Select value={formData.country} onValueChange={(val) => setFormData({...formData, country: val ?? ""})}>
                  <SelectTrigger className="h-12 bg-slate-50/50 border-slate-100 rounded-xl">
                    <SelectValue placeholder="Select Country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pk">Pakistan</SelectItem>
                    <SelectItem value="ng">Nigeria</SelectItem>
                    <SelectItem value="az">Azerbaijan</SelectItem>
                    <SelectItem value="uz">Uzbekistan</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-bold text-[#001e40] mb-2 block uppercase tracking-wider text-[10px]">Education Level</label>
                <Select value={formData.educationLevel} onValueChange={(val) => setFormData({...formData, educationLevel: val ?? ""})}>
                  <SelectTrigger className="h-12 bg-slate-50/50 border-slate-100 rounded-xl">
                    <SelectValue placeholder="Current Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="highschool">High School</SelectItem>
                    <SelectItem value="undergrad">Undergraduate</SelectItem>
                    <SelectItem value="grad">Postgraduate</SelectItem>
                    <SelectItem value="phd">PhD</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-2 flex items-start gap-3 py-2">
                <Checkbox 
                  id="terms" 
                  className="mt-1 border-slate-200 data-[state=checked]:bg-[#001e40]" 
                  onCheckedChange={(checked) => setFormData({...formData, terms: !!checked})}
                />
                <label htmlFor="terms" className="text-xs text-slate-500 leading-relaxed font-medium">
                  I agree to the <Link href="#" className="text-[#001e40] font-bold hover:underline">Terms of Service</Link> and <Link href="#" className="text-[#001e40] font-bold hover:underline">Privacy Policy</Link>.
                </label>
              </div>

              <Button 
                type="submit"
                disabled={isLoading}
                className="md:col-span-2 h-14 bg-[#001e40] hover:bg-[#003366] text-white rounded-xl font-bold shadow-lg transition-all active:scale-[0.98] gap-3"
              >
                {isLoading ? "Creating account..." : "Create Account"}
                <ArrowRight size={20} />
              </Button>
            </form>
          </div>

          <div className="mt-8 text-center">
            <p className="text-slate-500 font-medium">
              Already have an account?{" "}
              <button onClick={() => onNavigate && onNavigate("login")} className="text-[#001e40] font-bold hover:text-blue-600 transition-colors underline decoration-blue-200 underline-offset-4">
                Login here
              </button>
            </p>
          </div>
        </motion.div>
      </main>

      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none">
        <div className="absolute -top-[10%] -right-[5%] w-[600px] h-[600px] bg-blue-100/50 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-[0%] -left-[10%] w-[500px] h-[500px] bg-cyan-100/30 blur-[120px] rounded-full"></div>
      </div>
    </div>
  )
}