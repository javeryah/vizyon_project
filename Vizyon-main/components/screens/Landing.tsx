"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu"
import { Sparkles, ArrowRight, BrainCircuit, GraduationCap, DollarSign, Calendar, MapPin, Star, Globe, Mail, Phone, ChevronRight } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { NavigateFunction } from "@/lib/types"

export default function LandingPage({ onNavigate }: { onNavigate?: NavigateFunction }) {
  return (
    <div className="min-h-screen bg-[#f7f9fb] selection:bg-blue-100 selection:text-blue-900">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-[#f7f9fb]/80 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_20px_rgba(0,51,102,0.05)]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-[#001e40] tracking-tight">VIZYON</div>
          
          <div className="hidden lg:block">
            <NavigationMenu>
              <NavigationMenuList className="gap-2">
                <NavItem onClick={() => onNavigate && onNavigate("landing")}>Home</NavItem>
                <NavItem onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}>Features</NavItem>
                <NavItem onClick={() => onNavigate && onNavigate("universities")}>Universities</NavItem>
                <NavItem onClick={() => onNavigate && onNavigate("scholarships")}>Scholarships</NavItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => onNavigate && onNavigate("login")} className="text-[#001e40] font-semibold hover:text-blue-600 transition-colors">
              Login
            </Button>
            <Button onClick={() => onNavigate && onNavigate("signup")} className="bg-[#001e40] hover:bg-[#003366] text-white px-6 py-2.5 rounded-lg shadow-md transition-all active:scale-95">
              Register
            </Button>
          </div>
        </div>
      </nav>

      <main className="pt-24 overflow-hidden">
        {/* Hero Section */}
        <section className="relative max-w-7xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 space-y-8 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full border border-blue-100">
              <Sparkles size={16} />
              <span className="text-xs font-bold uppercase tracking-wider">Next-Gen Admission Platform</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-[#001e40] leading-[1.1]">
              Your Academic Future, <span className="text-[#006875]">Defined by Intelligence</span>
            </h1>
            
            <p className="text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Navigate the prestigious global university ecosystem with personalized data-driven insights. Secure scholarships and track your journey in real-time.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start">
              <Button onClick={() => onNavigate && onNavigate("signup")} className="h-14 px-8 bg-[#001e40] hover:bg-[#003366] text-white rounded-xl text-lg font-bold shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 gap-2">
                Get Started
                <ArrowRight size={20} />
              </Button>
              <Button onClick={() => onNavigate && onNavigate("universities")} variant="outline" className="h-14 px-8 border-slate-200 text-[#001e40] rounded-xl text-lg font-bold hover:bg-white hover:border-slate-300 transition-all">
                Explore Universities
              </Button>
            </div>
          </motion.div>

          {/* Hero AI Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative"
          >
            {/* Background Blobs */}
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-cyan-200/20 rounded-full blur-[100px]"></div>
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-200/20 rounded-full blur-[100px]"></div>

            <div className="relative bg-white/70 backdrop-blur-2xl p-8 rounded-[32px] border border-white/40 shadow-[0_20px_50px_rgba(0,51,102,0.1)] overflow-hidden">
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#001e40] flex items-center justify-center text-[#9cf0ff]">
                    <BrainCircuit size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#001e40]">Matching Engine</h3>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-extrabold">Analysis active</p>
                  </div>
                </div>
                <Badge className="bg-[#9cf0ff]/30 text-[#006875] border-none font-bold py-1 px-4">98% Match</Badge>
              </div>

              <div className="space-y-6">
                <div className="p-5 bg-white/50 rounded-2xl border border-white/40">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-bold text-slate-700">Target Institution</span>
                    <span className="text-[#006875] font-bold text-sm">Optimal</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "85%" }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-[#001e40] to-[#006875]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/40 backdrop-blur-md p-4 rounded-xl border border-white/40">
                    <p className="text-[10px] text-slate-500 font-extrabold uppercase mb-1">Admission Rate</p>
                    <p className="text-2xl font-bold text-[#001e40]">82%</p>
                  </div>
                  <div className="bg-[#9cf0ff]/10 backdrop-blur-md p-4 rounded-xl border border-[#9cf0ff]/20">
                    <p className="text-[10px] text-[#006875] font-extrabold uppercase mb-1">Grant Prob.</p>
                    <p className="text-2xl font-bold text-[#006875]">75%</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section id="features" className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#001e40] mb-4">Core Intelligent Engines</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Leverage state-of-the-art AI to streamline every stage of your university admission process.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              icon={<Sparkles className="text-blue-600" />} 
              title="AI Recommendations" 
              description="Smart suggestions based on your academic profile and career goals."
              footer={<div className="flex items-center gap-2"><span className="text-[10px] font-bold text-blue-600 uppercase">Active Now</span><span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span></div>}
            />
            <FeatureCard 
              icon={<BrainCircuit className="text-[#006875]" />} 
              title="Smart Matching" 
              description="Proprietary algorithms that pair you with institutions where you'll thrive."
              footer={<div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden"><div className="w-3/4 h-full bg-[#001e40]"></div></div>}
            />
            <FeatureCard 
              icon={<DollarSign className="text-emerald-600" />} 
              title="Scholarship Finder" 
              description="Unlock exclusive funding opportunities tailored to your specific background."
              footer={<div className="bg-emerald-50 text-emerald-700 py-1 px-3 rounded-lg text-[10px] font-bold">$2M+ Distributed</div>}
            />
            <FeatureCard 
              icon={<Calendar className="text-amber-600" />} 
              title="Application Planner" 
              description="Automated deadlines and task management for all your submissions."
              footer={<div className="flex -space-x-2"><div className="w-6 h-6 rounded-full bg-slate-200 border-2 border-white"></div><div className="w-6 h-6 rounded-full bg-[#001e40] border-2 border-white flex items-center justify-center text-[8px] text-white">+5</div></div>}
            />
          </div>
        </section>

        {/* Featured Universities */}
        <section id="universities" className="bg-slate-100/50 py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-[#001e40] mb-2">Featured Institutions</h2>
                <p className="text-slate-500">Top-rated universities currently accepting applications.</p>
              </div>
              <button onClick={() => onNavigate && onNavigate("universities")} className="group text-[#001e40] font-bold flex items-center gap-2 hover:gap-3 transition-all border-b-2 border-[#001e40]/10 pb-1">
                View All Universities
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <UniCard 
                name="Istanbul Technical University" 
                location="Istanbul, Turkey" 
                rank="#1 National" 
                tuition="$4,500 / year" 
                acceptance="8.5%"
                image="https://lh3.googleusercontent.com/aida-public/AB6AXuD0jmv6xt7MkehTqWGMOhacg4nTaNsJ6JRoNCkPeAinz7-48N_4Ig82-1Qxhu8rX3MvVnJvxnDxuVtDK0U2q-UpdgCq3n8esdB0E3Z6cqLKowcNzFNFSBfvYUbfmb0Lan7HKivq8q0rJexSj63fCvc0-bab3FkkHt4up6KbrI7yPXnXV4yc0OzbB13ESGFaPu6LrEW1Crh6ly6ubsvQtxpi_0u91t8bxjmKkGnILG_Lpue7n_pZyKH-gLzJRn_SpWMrHtVICrsWm6o"
              />
              <UniCard 
                name="Middle East Technical Uni" 
                location="Ankara, Turkey" 
                rank="#3 National" 
                tuition="$3,800 / year" 
                acceptance="12.2%"
                image="https://lh3.googleusercontent.com/aida-public/AB6AXuAtnAWjgt8tqEmzsJGIeES1LpNydGwAMJZZfY1NO2SmSP4hapxyRcDgsSNOzS9KyigNz2FWVTD-tsBqM-J59vbBTWwKlCYrjr5JpYO9v_d5RrlLxxqqmrcDDJVMzXY9H1RVJOLXSYoZH2x1J3ntNI_l0PAypmU7yX9ZhURnktbihCdp1V7OoW59cdwJnX430pJ9x7SK5BIxFwvf-6WD6JfTZKiTw8NrzgYSqDDh-ib-13GupYAlx951RPE3O9RRiGYBIuEYqPMnjMs"
              />
              <UniCard 
                name="Koç University" 
                location="Istanbul, Turkey" 
                rank="#1 Private" 
                tuition="$19,500 / year" 
                acceptance="5.4%"
                image="https://lh3.googleusercontent.com/aida-public/AB6AXuDTL65E3pytZjFZSXC82gMLWAfxiCXXbIYumlLyGwmWHwDEElOG85h3FEmD07cdpspz57-rhmtzWLh7cfdL5XPc4yq-K_coWc5HWCyZL3HWs74Qw5KduYxpQ91xZuu0GJtaEhBydt9nuVO5eE5ksv0O9GfTZ_c0-jjM2QKNLv5vOE3f9kLK3XfPPy46pqJIkW3jW9vQ0B5rB9PYbuGsYwP25OsolZR0OGseWxg1UTtNB6zH4Tp0sx61hKbsw-aTm1I60O8zVRuka6E"
              />
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-[#001e40] py-24">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            <StatItem value="10k+" label="Students Guided" />
            <StatItem value="200+" label="University Partners" />
            <StatItem value="94%" label="Match Accuracy" />
            <StatItem value="45" label="Countries Represented" />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white pt-24 pb-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 mb-20">
            <div className="space-y-6">
              <div className="text-2xl font-bold text-[#001e40]">VIZYON</div>
              <p className="text-slate-500 max-w-xs leading-relaxed">
                Empowering the next generation of global leaders through intelligent academic matching and guidance.
              </p>
              <div className="flex gap-4">
                <SocialIcon icon={<Globe size={20} />} />
                <SocialIcon icon={<ChevronRight size={20} />} />
              </div>
            </div>
            
            <FooterCol title="Platform" items={["Features", "AI Matcher", "Universities", "Scholarships"]} />
            <FooterCol title="Contact" items={[
              <div key="email" className="flex items-center gap-2"><Mail size={16} /> hello@vizyon.ai</div>,
              <div key="phone" className="flex items-center gap-2"><Phone size={16} /> +90 212 555 0123</div>,
              <div key="loc" className="flex items-center gap-2"><MapPin size={16} /> Istanbul, Turkey</div>
            ]} />
            <FooterCol title="Support" items={["Help Center", "Terms of Service", "Privacy Policy", "Student Mentors"]} />
          </div>

          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-medium">
            <p>© 2024 VIZYON AI Intelligence. All rights reserved.</p>
            <div className="flex gap-8 uppercase tracking-widest">
              <Link href="#" className="hover:text-blue-900 transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-blue-900 transition-colors">Terms of Use</Link>
              <Link href="#" className="hover:text-blue-900 transition-colors">Cookies</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function NavItem({ onClick, children }: { onClick: () => void, children: React.ReactNode }) {
  return (
    <NavigationMenuItem>
      <button 
        onClick={onClick}
        className={`${navigationMenuTriggerStyle()} bg-transparent text-slate-600 font-semibold hover:text-[#001e40] cursor-pointer`}
      >
        {children}
      </button>
    </NavigationMenuItem>
  )
}

function FeatureCard({ icon, title, description, footer }: { icon: React.ReactNode, title: string, description: string, footer: React.ReactNode }) {
  return (
    <div className="group bg-white p-10 rounded-[32px] border border-transparent hover:border-blue-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
      <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-[#001e40] mb-4">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow">{description}</p>
      <div className="pt-6 border-t border-slate-50 flex justify-between items-center">
        {footer}
      </div>
    </div>
  )
}

function UniCard({ name, location, rank, tuition, acceptance, image }: { name: string, location: string, rank: string, tuition: string, acceptance: string, image: string }) {
  return (
    <Card className="group overflow-hidden rounded-[24px] border-none shadow-sm hover:shadow-2xl transition-all duration-500 bg-white">
      <div className="h-64 overflow-hidden relative">
        <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black text-[#001e40] shadow-xl uppercase tracking-tighter">
          {rank}
        </div>
      </div>
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-bold text-[#001e40] group-hover:text-blue-600 transition-colors line-clamp-1">{name}</CardTitle>
        <div className="flex items-center gap-1.5 text-slate-400 text-xs font-bold uppercase tracking-wide">
          <MapPin size={14} className="text-blue-500" />
          {location}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex justify-between items-center py-4 border-y border-slate-50">
          <div>
            <p className="text-[10px] uppercase font-black text-slate-300 tracking-[0.2em] mb-1">Tuition Est.</p>
            <p className="text-[#001e40] font-bold">{tuition}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase font-black text-slate-300 tracking-[0.2em] mb-1">Acceptance</p>
            <p className="text-[#006875] font-bold">{acceptance}</p>
          </div>
        </div>
        <Button className="w-full h-12 bg-slate-100 text-[#001e40] hover:bg-[#001e40] hover:text-white rounded-xl font-bold shadow-none transition-all">View Details</Button>
      </CardContent>
    </Card>
  )
}

function StatItem({ value, label }: { value: string, label: string }) {
  return (
    <div>
      <p className="text-5xl font-black text-[#9cf0ff] mb-2">{value}</p>
      <p className="text-blue-200/60 text-[10px] font-bold uppercase tracking-[0.3em]">{label}</p>
    </div>
  )
}

function FooterCol({ title, items }: { title: string; items: (string | React.ReactNode)[] }) {
  return (
    <div>
      <h5 className="font-bold text-[#001e40] mb-8 uppercase tracking-widest text-[10px]">{title}</h5>
      <ul className="space-y-4 text-slate-500 text-sm font-medium">
        {items.map((item, idx) => (
          <li key={idx}>
            {typeof item === 'string' ? (
              <Link href="#" className="hover:text-blue-600 transition-colors">{item}</Link>
            ) : (
              item
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <Link href="#" className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-[#001e40] hover:bg-[#001e40] hover:text-white hover:border-[#001e40] transition-all">
      {icon}
    </Link>
  )
}
