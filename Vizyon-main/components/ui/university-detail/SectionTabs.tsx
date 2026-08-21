"use client"

import { useState, useEffect } from "react"

export interface TabItemDef {
  id: string
  label: string
}

const TABS: TabItemDef[] = [
  { id: "overview", label: "Overview" },
  { id: "programs", label: "Programs" },
  { id: "admissions", label: "Admissions" },
  { id: "eligibility", label: "Eligibility" },
  { id: "tuition", label: "Tuition & Costs" },
  { id: "scholarships", label: "Scholarships" },
  { id: "campus", label: "Campus Life" },
  { id: "requirements", label: "Requirements" },
]

export function SectionTabs() {
  const [activeTab, setActiveTab] = useState("overview")

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId)
    const element = document.getElementById(tabId)
    if (element) {
      const yOffset = -90 // offset for sticky header
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({ top: y, behavior: "smooth" })
    }
  }

  // Scroll spy to highlight active tab
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 120
      for (let i = TABS.length - 1; i >= 0; i--) {
        const el = document.getElementById(TABS[i].id)
        if (el && el.offsetTop <= scrollPos) {
          setActiveTab(TABS[i].id)
          break
        }
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav className="sticky top-0 z-30 bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-xs px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar scroll-smooth py-1">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`whitespace-nowrap px-4 py-3 text-xs sm:text-sm font-black transition-all relative rounded-xl my-1 ${
                isActive
                  ? "text-[#001e40] bg-blue-50/70 font-black"
                  : "text-slate-500 hover:text-[#001e40] hover:bg-slate-50 font-bold"
              }`}
            >
              {tab.label}
              {isActive && (
                <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#00e3fd] rounded-full" />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
