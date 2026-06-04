"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Trophy, Users, ShieldAlert, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeroSectionProps {
  onJoinClick: () => void;
}

export default function HeroSection({ onJoinClick }: HeroSectionProps) {
  // Title words for reveal animation
  const titleLine1 = "ENTRENA".split(" ")
  const titleLine2 = "SIN LÍMITES".split(" ")

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const wordVariants = {
    hidden: { opacity: 0, y: 30, skewY: 5 },
    visible: {
      opacity: 1,
      y: 0,
      skewY: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  }

  const stats = [
    { value: "5000+", label: "Socios Activos", icon: Users },
    { value: "20+", label: "Coaches Certificados", icon: Trophy },
    { value: "24/7", label: "Acceso Total", icon: Sparkles },
  ]

  return (
    <section className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-black pt-28 pb-10">
      {/* Background Image with Dark Overlays */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/hero_bg.png"
          alt="Gym high intensity workout atmosphere"
          fill
          priority
          className="object-cover opacity-45 scale-105"
        />
        {/* Dark radial and linear gradients to ensure contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-[#050505]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(198,255,0,0.04),transparent_50%)]" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl text-left"
        >
          {/* Subtitle Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#c6ff00]/30 bg-[#c6ff00]/5 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#c6ff00]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c6ff00] opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#c6ff00]"></span>
            </span>
            BIENVENIDO A APEX ATHLETICS
          </motion.div>

          {/* Aggressive Headings */}
          <h1 className="font-heading-italic text-5xl sm:text-7xl md:text-8xl lg:text-[9.5rem] leading-[0.9] text-white">
            <span className="block overflow-hidden pb-2">
              {titleLine1.map((word, i) => (
                <motion.span
                  key={i}
                  variants={wordVariants}
                  className="inline-block mr-4"
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <span className="block overflow-hidden text-[#c6ff00] pb-2">
              {titleLine2.map((word, i) => (
                <motion.span
                  key={i}
                  variants={wordVariants}
                  className="inline-block mr-4 text-glow"
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="mt-6 max-w-xl text-base sm:text-lg text-zinc-400 font-medium leading-relaxed"
          >
            El templo definitivo para desafiar tus límites físicos y mentales. Con equipamiento de nivel olímpico, entrenadores profesionales y la comunidad más comprometida.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Button
              onClick={onJoinClick}
              size="lg"
              className="bg-[#c6ff00] text-black hover:bg-[#b0e600] font-bold text-sm uppercase tracking-widest px-8 h-12 transition-all active:scale-98 shadow-[0_0_20px_rgba(198,255,0,0.15)] hover:shadow-[0_0_30px_rgba(198,255,0,0.4)] flex items-center gap-2 cursor-pointer"
            >
              ÚNETE AHORA
              <ArrowRight className="size-4" />
            </Button>
            <Button
              onClick={() => {
                const target = document.getElementById("planes")
                target?.scrollIntoView({ behavior: "smooth" })
              }}
              variant="outline"
              size="lg"
              className="border-zinc-700 bg-transparent text-white hover:bg-zinc-900 hover:border-zinc-500 font-bold text-sm uppercase tracking-widest px-8 h-12 transition-all cursor-pointer"
            >
              VER PLANES
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats Section at bottom */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="grid grid-cols-3 gap-4 border-t border-zinc-800/80 pt-8"
        >
          {stats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <div key={idx} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-900 text-[#c6ff00] border border-zinc-800 shrink-0">
                  <Icon className="size-5" />
                </div>
                <div>
                  <div className="font-heading-italic text-2xl sm:text-4xl text-white leading-none">
                    {stat.value}
                  </div>
                  <div className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-zinc-500 mt-1">
                    {stat.label}
                  </div>
                </div>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
