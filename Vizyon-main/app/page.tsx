"use client"

import { useState } from "react"
import { NavigateFunction, ScreenType } from "@/lib/types"
import LandingPage from "@/components/screens/Landing"
import LoginPage from "@/components/screens/Login"
import SignupPage from "@/components/screens/Signup"
import DashboardPage from "@/components/screens/Dashboard"
import PlannerPage from "@/components/screens/Planner"
import ProgressPage from "@/components/screens/Progress"
import ProfilePage from "@/components/screens/Profile"
import ProfilingPage from "@/components/screens/Profiling"
import ScholarshipsPage from "@/components/screens/Scholarships"
import UniversitiesPage from "@/components/screens/Universities"
import UniversityDetail from "@/components/screens/UniversityDetail"

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>("landing")
  const [selectedUniversityId, setSelectedUniversityId] = useState<string | null>(null)

  const navigate: NavigateFunction = (screen, params) => {
    setCurrentScreen(screen)
    if (params?.id) {
      setSelectedUniversityId(params.id)
    }
  }

  return (
    <>
      {currentScreen === "landing" && <LandingPage onNavigate={navigate} />}
      {currentScreen === "login" && <LoginPage onNavigate={navigate} />}
      {currentScreen === "signup" && <SignupPage onNavigate={navigate} />}
      {currentScreen === "profiling" && <ProfilingPage onNavigate={navigate} />}
      {currentScreen === "dashboard" && <DashboardPage onNavigate={navigate} />}
      {currentScreen === "planner" && <PlannerPage onNavigate={navigate} />}
      {currentScreen === "progress" && <ProgressPage onNavigate={navigate} />}
      {currentScreen === "profile" && <ProfilePage onNavigate={navigate} />}
      {currentScreen === "scholarships" && <ScholarshipsPage onNavigate={navigate} />}
      {currentScreen === "universities" && <UniversitiesPage onNavigate={navigate} />}
      {currentScreen === "university-detail" && <UniversityDetail id={selectedUniversityId} onNavigate={navigate} />}
    </>
  )
}