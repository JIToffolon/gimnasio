"use client"

import React, { useState } from "react"
import Navbar from "@/components/Navbar"
import HeroSection from "@/components/HeroSection"
import ClassesSection from "@/components/ClassesSection"
import TrainersSection from "@/components/TrainersSection"
import PricingSection from "@/components/PricingSection"
import FaqSection from "@/components/FaqSection"
import Footer from "@/components/Footer"
import JoinDialog from "@/components/JoinDialog"

export default function Home() {
  const [isJoinOpen, setIsJoinOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState("")

  // Global handler to open the registration dialog with a pre-selected plan
  const handleOpenJoin = (plan: string = "") => {
    setSelectedPlan(plan)
    setIsJoinOpen(true)
  }

  return (
    <div className="relative min-h-screen flex flex-col bg-[#050505] text-zinc-100 overflow-x-hidden">
      {/* Navigation */}
      <Navbar onJoinClick={() => handleOpenJoin("")} />
      
      {/* Sections */}
      <main className="flex-1">
        <HeroSection onJoinClick={() => handleOpenJoin("")} />
        <ClassesSection onJoinClick={(plan) => handleOpenJoin(plan)} />
        <TrainersSection />
        <PricingSection onJoinClick={(plan) => handleOpenJoin(plan)} />
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Registration/Booking Modal */}
      <JoinDialog
        isOpen={isJoinOpen}
        onOpenChange={setIsJoinOpen}
        defaultPlan={selectedPlan}
      />
    </div>
  )
}
