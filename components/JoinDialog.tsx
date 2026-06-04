"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2, Dumbbell, Send } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface JoinDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  defaultPlan?: string;
}

export default function JoinDialog({
  isOpen,
  onOpenChange,
  defaultPlan = "",
}: JoinDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    plan: "",
    goal: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  // Synchronize default plan when modal opens
  useEffect(() => {
    if (isOpen) {
      setFormData({
        name: "",
        email: "",
        phone: "",
        plan: defaultPlan || "",
        goal: "",
      })
      setIsSubmitted(false)
    }
  }, [isOpen, defaultPlan])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.phone || !formData.plan) {
      alert("Por favor, completa los campos obligatorios.")
      return
    }

    setIsSubmitting(true)
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      // Reset form and close modal after delay
      setTimeout(() => {
        onOpenChange(false)
      }, 2500)
    }, 1200)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md border-zinc-800 bg-[#0e0e11] p-6 text-zinc-100 shadow-2xl">
        <DialogHeader className="space-y-2">
          <div className="flex items-center gap-2">
            <Dumbbell className="size-6 text-[#c6ff00] animate-pulse" />
            <DialogTitle className="font-heading-italic text-2xl tracking-wide text-white">
              ÚNETE AL TEMPLO
            </DialogTitle>
          </div>
          <DialogDescription className="text-zinc-400">
            Completa tus datos para agendar tu clase de prueba gratis o activar tu membresía.
          </DialogDescription>
        </DialogHeader>

        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleSubmit}
              className="space-y-4 pt-2"
            >
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Nombre Completo <span className="text-[#c6ff00]">*</span>
                </label>
                <Input
                  required
                  placeholder="Ej. Juan Pérez"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="h-10 border-zinc-800 bg-[#141419] text-zinc-100 placeholder:text-zinc-600 focus-visible:border-[#c6ff00] focus-visible:ring-[#c6ff00]/20"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Email <span className="text-[#c6ff00]">*</span>
                  </label>
                  <Input
                    required
                    type="email"
                    placeholder="juan@email.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="h-10 border-zinc-800 bg-[#141419] text-zinc-100 placeholder:text-zinc-600 focus-visible:border-[#c6ff00] focus-visible:ring-[#c6ff00]/20"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Teléfono <span className="text-[#c6ff00]">*</span>
                  </label>
                  <Input
                    required
                    type="tel"
                    placeholder="+54 9 11 1234 5678"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    className="h-10 border-zinc-800 bg-[#141419] text-zinc-100 placeholder:text-zinc-600 focus-visible:border-[#c6ff00] focus-visible:ring-[#c6ff00]/20"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Plan de Interés <span className="text-[#c6ff00]">*</span>
                </label>
                <select
                  required
                  value={formData.plan}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, plan: e.target.value }))
                  }
                  className="flex h-10 w-full rounded-lg border border-zinc-800 bg-[#141419] px-3 py-2 text-sm text-zinc-100 outline-none focus:border-[#c6ff00] focus:ring-1 focus:ring-[#c6ff00]/50 cursor-pointer"
                >
                  <option value="" disabled className="bg-[#141419]">
                    Selecciona un plan de membresía
                  </option>
                  <option value="clase-gratis" className="bg-[#141419]">
                    Clase de Prueba (Gratis)
                  </option>
                  <option value="basico" className="bg-[#141419]">
                    Plan Básico ($29/mes)
                  </option>
                  <option value="pro" className="bg-[#141419]">
                    Plan PRO ($49/mes)
                  </option>
                  <option value="elite" className="bg-[#141419]">
                    Plan ELITE ($79/mes)
                  </option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Objetivo Principal
                </label>
                <select
                  value={formData.goal}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, goal: e.target.value }))
                  }
                  className="flex h-10 w-full rounded-lg border border-zinc-800 bg-[#141419] px-3 py-2 text-sm text-zinc-100 outline-none focus:border-[#c6ff00] focus:ring-1 focus:ring-[#c6ff00]/50 cursor-pointer"
                >
                  <option value="" className="bg-[#141419]">
                    ¿Cuál es tu meta? (Opcional)
                  </option>
                  <option value="musculacion" className="bg-[#141419]">
                    Hipertrofia / Musculación
                  </option>
                  <option value="crossfit" className="bg-[#141419]">
                    CrossFit / Acondicionamiento
                  </option>
                  <option value="spinning" className="bg-[#141419]">
                    Spinning / Resistencia Cardio
                  </option>
                  <option value="boxeo" className="bg-[#141419]">
                    Boxeo / Defensa Personal
                  </option>
                  <option value="peso" className="bg-[#141419]">
                    Pérdida de Peso
                  </option>
                </select>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 h-11 w-full bg-[#c6ff00] text-black font-bold hover:bg-[#b0e600] active:translate-y-px transition-all text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <span className="inline-block size-4 animate-spin rounded-full border-2 border-black border-t-transparent" />
                ) : (
                  <>
                    <Send className="size-4" />
                    Enviar Solicitud
                  </>
                )}
              </Button>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="flex flex-col items-center justify-center py-10 text-center"
            >
              <CheckCircle2 className="size-16 text-[#c6ff00] mb-4 animate-bounce" />
              <h3 className="font-heading-italic text-2xl tracking-wide text-white mb-2">
                ¡BIENVENIDO AL TEMPLO!
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-xs leading-relaxed">
                Hemos recibido tus datos con éxito. Uno de nuestros coaches te contactará en breve para activar tu acceso.
              </p>
              <div className="mt-6 flex items-center gap-2 text-xs text-[#c6ff00] bg-[#c6ff00]/10 px-3 py-1.5 rounded-full uppercase tracking-widest font-bold">
                <Dumbbell className="size-3.5" /> Prepárate para entrenar
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  )
}
