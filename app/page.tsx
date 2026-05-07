"use client"

import { useState } from "react"
import { LandingPage } from "@/components/landing-page"
import { VartaSyncDashboard } from "@/components/vartasync-dashboard"
import { AuthModal } from "@/components/auth-modal"
import { LoginPage } from "@/components/login-page"
import { SignUpPage } from "@/components/signup-page"

type View = "landing" | "login" | "signup" | "dashboard"

export default function Page() {
  const [view, setView] = useState<View>("landing")
  const [showAuthModal, setShowAuthModal] = useState(false)

  const handleGetStarted = () => {
    setShowAuthModal(true)
  }

  const handleCloseModal = () => {
    setShowAuthModal(false)
  }

  const handleSelectLogin = () => {
    setShowAuthModal(false)
    setView("login")
  }

  const handleSelectSignUp = () => {
    setShowAuthModal(false)
    setView("signup")
  }

  const handleLogin = () => {
    setView("dashboard")
  }

  const handleSignUp = () => {
    setView("dashboard")
  }

  const handleBackToLanding = () => {
    setView("landing")
  }

  const handleLogout = () => {
    setView("landing")
  }

  if (view === "dashboard") {
    return <VartaSyncDashboard onLogout={handleLogout} />
  }

  if (view === "login") {
    return (
      <LoginPage 
        onLogin={handleLogin} 
        onBack={handleBackToLanding}
        onSwitchToSignUp={() => setView("signup")}
      />
    )
  }

  if (view === "signup") {
    return (
      <SignUpPage 
        onSignUp={handleSignUp} 
        onBack={handleBackToLanding}
        onSwitchToLogin={() => setView("login")}
      />
    )
  }

  return (
    <>
      <LandingPage onLogin={handleGetStarted} />
      <AuthModal 
        isOpen={showAuthModal}
        onClose={handleCloseModal}
        onSelectLogin={handleSelectLogin}
        onSelectSignUp={handleSelectSignUp}
      />
    </>
  )
}
