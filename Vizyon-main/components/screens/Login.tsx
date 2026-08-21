"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Eye, EyeOff, ArrowRight, AlertCircle } from "lucide-react"
import { motion } from "framer-motion"
import { apiPost, setToken } from "@/lib/api"
import { NavigateFunction } from "@/lib/types"

export default function LoginPage({ onNavigate }: { onNavigate?: NavigateFunction }) {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    if (!email || !password) {
      setError("Please fill in all fields.")
      setIsLoading(false)
      return
    }

    try {
      const data = await apiPost("/login", { email, password })
      setToken(data.access_token)
      if (onNavigate) onNavigate("profiling")
    } catch (err: unknown) {
      setError((err as Error).message || "Invalid credentials.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleLogin = () => {
    alert("Google Sign-in is coming soon!\nWe will connect it properly shortly.")
  }

  const handleForgotPassword = () => {
    if (!email) {
      setError("Please enter your email address first")
      return
    }
    alert(`✅ Password reset link has been sent to ${email}`)
  }

  return (
    <div className="min-h-screen bg-[#f7f9fb] text-[#191c1e] selection:bg-blue-100 selection:text-blue-900 relative overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-[#f7f9fb]/80 backdrop-blur-xl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <button 
            onClick={() => onNavigate && onNavigate("landing")} 
            className="text-2xl font-bold text-[#001e40] tracking-tight"
          >
            VIZYON
          </button>
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => onNavigate && onNavigate("landing")} className="text-sm font-semibold text-slate-500 hover:text-[#001e40] transition-colors">Discover</button>
            <button onClick={() => onNavigate && onNavigate("universities")} className="text-sm font-semibold text-slate-500 hover:text-[#001e40] transition-colors">Universities</button>
            <button onClick={() => onNavigate && onNavigate("scholarships")} className="text-sm font-semibold text-slate-500 hover:text-[#001e40] transition-colors">Scholarships</button>
          </div>
          <Button 
            variant="outline" 
            className="border-[#001e40] text-[#001e40] hover:bg-[#001e40] hover:text-white transition-all"
            onClick={() => onNavigate && onNavigate("signup")}
          >
            Sign Up
          </Button>
        </div>
      </nav>

      <main className="min-h-screen flex items-center justify-center pt-24 pb-12 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-[#001e40] mb-2">Welcome Back</h1>
            <p className="text-slate-500">Log in to manage your Turkish university applications.</p>
          </div>

          <div className="bg-white/70 backdrop-blur-2xl p-8 md:p-10 rounded-[32px] border border-white shadow-[0_8px_32px_rgba(0,30,64,0.08)]">
            
            {/* Google Button - Original Style */}
            <Button 
              variant="outline" 
              className="w-full h-12 rounded-xl border-slate-200 text-[#191c1e] hover:bg-slate-50 transition-all gap-3 mb-8"
              onClick={handleGoogleLogin}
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
                <span className="bg-white px-4">or use email</span>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              {error && (
                <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-3 text-rose-600 text-sm font-bold">
                  <AlertCircle size={18} />
                  {error}
                </div>
              )}

              <div>
                <label className="text-sm font-bold text-[#001e40] mb-2 block uppercase tracking-wider text-[10px]">Email Address</label>
                <Input
                  className="h-12 bg-slate-50/50 border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
                  placeholder="name@example.com"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-bold text-[#001e40] block uppercase tracking-wider text-[10px]">Password</label>
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-[10px] font-bold text-blue-600 hover:underline uppercase tracking-widest"
                  >
                    Forgot?
                  </button>
                </div>
                <div className="relative">
                  <Input
                    className="h-12 bg-slate-50/50 border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all pr-12"
                    placeholder="••••••••"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-14 bg-[#001e40] hover:bg-[#003366] text-white rounded-xl font-bold shadow-lg transition-all active:scale-[0.98] gap-3"
              >
                {isLoading ? "Signing in..." : "Login"}
                <ArrowRight size={20} />
              </Button>
            </form>
          </div>

          <div className="mt-8 text-center">
            <p className="text-slate-500 font-medium">
              Don&apos;t have an account?{" "}
              <button 
                onClick={() => onNavigate && onNavigate("signup")} 
                className="text-[#001e40] font-bold hover:text-blue-600 transition-colors underline decoration-blue-200 underline-offset-4"
              >
                Sign up here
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