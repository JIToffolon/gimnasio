"use client"

import React, { useState, useEffect } from "react"
import { Dumbbell, Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"

interface NavbarProps {
  onJoinClick: () => void;
}

export default function Navbar({ onJoinClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Listen to scroll to update background opacity
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "Clases", href: "#clases" },
    { name: "Entrenadores", href: "#entrenadores" },
    { name: "Planes", href: "#planes" },
    { name: "Preguntas", href: "#faqs" },
  ]

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()

    if (href === "#") {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      })
      setIsMobileMenuOpen(false)
      return
    }

    const id = href.replace("#", "")
    const element = document.getElementById(id)
    if (element) {
      const headerOffset = 80 // height of sticky header + spacing
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.scrollY - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      })

      // Close the mobile menu after a short delay so the click target
      // isn't unmounted before the smooth scroll animation is registered
      setTimeout(() => {
        setIsMobileMenuOpen(false)
      }, 990)
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-40 w-full border-b transition-all duration-300 ${isScrolled
          ? "border-zinc-800/80 bg-[#050505]/85 backdrop-blur-md py-3 shadow-lg"
          : "border-transparent bg-transparent py-5"
          }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a
            href="#"
            onClick={(e) => handleScrollTo(e, "#")}
            className="flex items-center gap-2 group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#c6ff00] text-black transition-transform group-hover:scale-105 duration-200">
              <Dumbbell className="size-5 rotate-[-45deg] group-hover:rotate-0 transition-transform duration-300" />
            </div>
            <span className="font-heading-italic text-2xl tracking-widest text-white">
              APEX<span className="text-[#c6ff00]">.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="relative text-sm font-semibold uppercase tracking-wider text-zinc-400 hover:text-white transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Call to Action (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              onClick={onJoinClick}
              className="bg-[#c6ff00] text-black hover:bg-[#b0e600] font-bold text-xs uppercase tracking-widest px-5 h-9 rounded-md transition-all active:scale-98 shadow-[0_0_15px_rgba(198,255,0,0.1)] hover:shadow-[0_0_20px_rgba(198,255,0,0.3)] cursor-pointer"
            >
              ÚNETE AHORA
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Slide-down Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="fixed top-[61px] left-0 z-30 w-full border-b border-zinc-800 bg-[#050505]/95 backdrop-blur-lg md:hidden"
          >
            <div className="space-y-4 px-4 py-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="block text-base font-bold uppercase tracking-wider text-zinc-300 hover:text-[#c6ff00] transition-colors py-2 border-b border-zinc-900"
                >
                  {link.name}
                </a>
              ))}
              <Button
                onClick={() => {
                  setIsMobileMenuOpen(false)
                  onJoinClick()
                }}
                className="w-full bg-[#c6ff00] text-black hover:bg-[#b0e600] font-bold uppercase tracking-widest py-3 mt-4 cursor-pointer"
              >
                ÚNETE AHORA
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
