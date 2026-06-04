"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { Check, HelpCircle, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

interface PricingSectionProps {
  onJoinClick: (plan: string) => void;
}

export default function PricingSection({ onJoinClick }: PricingSectionProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly")

  const plans = [
    {
      id: "basico",
      name: "PLAN BÁSICO",
      priceMonthly: 29,
      priceYearly: 23, // ~20% discount
      description: "Ideal para entrenar a tu propio ritmo con equipamiento premium.",
      features: [
        "Acceso completo a la sala de musculación",
        "Vestuarios y duchas premium",
        "Rutina de entrenamiento base",
        "Acceso en horario regular (6:00 - 22:00)",
        "Acceso a 1 sucursal de tu elección",
      ],
      popular: false,
      buttonText: "COMENZAR BÁSICO",
      variant: "outline",
    },
    {
      id: "pro",
      name: "PLAN PRO",
      priceMonthly: 49,
      priceYearly: 39,
      description: "El plan definitivo para entrenar sin límites y maximizar resultados.",
      features: [
        "Acceso completo a sala de musculación 24/7",
        "Clases ilimitadas (CrossFit, Spinning, Boxeo)",
        "Rutina y seguimiento 100% personalizado",
        "Evaluación física y bioimpedancia mensual",
        "Acceso ilimitado a todas las sucursales",
        "1 Pase de invitado al mes",
      ],
      popular: true,
      buttonText: "OBTENER PLAN PRO",
      variant: "default",
    },
    {
      id: "elite",
      name: "PLAN ELITE",
      priceMonthly: 79,
      priceYearly: 63,
      description: "Para atletas exigentes que buscan recuperación y nutrición integral.",
      features: [
        "Todo lo incluido en el Plan PRO",
        "Asesoría nutricional dedicada (1 consulta/mes)",
        "Sesión semanal de fisioterapia y masajes",
        "Acceso ilimitado a zona de Spa y Saunas",
        "Toalla y kit de entrenamiento en cada visita",
        "Pases de invitados ilimitados (1 por visita)",
      ],
      popular: false,
      buttonText: "UNIRSE A ÉLITE",
      variant: "outline",
    },
  ]

  return (
    <section id="planes" className="relative bg-[#050505] py-24 sm:py-32 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 -z-10 h-[400px] w-[400px] rounded-full bg-[#c6ff00]/1 opacity-5 blur-[120px]" />
      <div className="absolute bottom-0 right-0 -z-10 h-[400px] w-[400px] rounded-full bg-[#c6ff00]/2 opacity-5 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#c6ff00]">
            MEMBRESÍAS A TU MEDIDA
          </span>
          <h2 className="font-heading-italic text-4xl sm:text-6xl text-white mt-2">
            PLANES DE <span className="text-[#c6ff00]">MEMBRESÍA</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-sm sm:text-base font-medium max-w-lg">
            Elige el nivel de acceso que necesitas para alcanzar tus objetivos. Sin contratos a largo plazo, cancélalo cuando quieras.
          </p>

          {/* Billing Cycle Selector */}
          <div className="mt-8 flex items-center justify-center rounded-full bg-zinc-900 border border-zinc-800 p-1">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`relative rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                billingCycle === "monthly" ? "text-black" : "text-zinc-400 hover:text-white"
              }`}
            >
              {billingCycle === "monthly" && (
                <motion.div
                  layoutId="billing-pill"
                  className="absolute inset-0 rounded-full bg-[#c6ff00]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">Mensual</span>
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`relative rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                billingCycle === "yearly" ? "text-black" : "text-zinc-400 hover:text-white"
              }`}
            >
              {billingCycle === "yearly" && (
                <motion.div
                  layoutId="billing-pill"
                  className="absolute inset-0 rounded-full bg-[#c6ff00]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                Anual
                <span className="rounded-md bg-black border border-zinc-800/80 px-1 py-0.5 text-[9px] font-extrabold text-[#c6ff00]">
                  -20%
                </span>
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 items-stretch">
          {plans.map((plan) => {
            const price = billingCycle === "monthly" ? plan.priceMonthly : plan.priceYearly
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex"
              >
                <Card
                  className={`relative flex flex-col flex-1 border bg-[#0e0e11] text-zinc-100 p-6 overflow-hidden rounded-xl transition-all duration-300 ${
                    plan.popular
                      ? "border-[#c6ff00] shadow-[0_0_30px_rgba(198,255,0,0.06)] md:-translate-y-4 md:scale-103"
                      : "border-zinc-800/80 hover:border-zinc-700 shadow-xl"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute top-0 right-0 z-20 flex items-center gap-1 rounded-bl-lg bg-[#c6ff00] px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-black">
                      <Sparkles className="size-3" /> RECOMENDADO
                    </div>
                  )}

                  <CardHeader className="p-0 pb-6 border-b border-zinc-800/80">
                    <CardTitle className="font-heading-italic text-2xl text-white tracking-wider">
                      {plan.name}
                    </CardTitle>
                    <CardDescription className="text-zinc-500 text-xs font-semibold mt-1">
                      {plan.description}
                    </CardDescription>

                    {/* Price display */}
                    <div className="mt-5 flex items-baseline gap-1">
                      <span className="text-zinc-400 text-xl font-bold">$</span>
                      <span className="font-heading-italic text-5xl sm:text-6xl text-white leading-none">
                        {price}
                      </span>
                      <span className="text-zinc-500 text-xs font-bold uppercase tracking-wider ml-1">
                        / mes
                      </span>
                    </div>
                    {billingCycle === "yearly" && (
                      <span className="text-[10px] font-bold text-[#c6ff00]/80 uppercase tracking-widest mt-1.5 block">
                        Facturado anualmente (${price * 12}/año)
                      </span>
                    )}
                  </CardHeader>

                  <CardContent className="p-0 py-6 flex-1">
                    <ul className="space-y-3.5">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-zinc-300 font-medium">
                          <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#c6ff00]/10 text-[#c6ff00] mt-0.5">
                            <Check className="size-3 stroke-[3px]" />
                          </div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>

                  <CardFooter className="p-0 pt-6 border-t border-zinc-800/80 bg-transparent">
                    <Button
                      onClick={() => onJoinClick(plan.id)}
                      className={`w-full h-11 font-bold text-xs uppercase tracking-wider cursor-pointer ${
                        plan.popular
                          ? "bg-[#c6ff00] text-black hover:bg-[#b0e600] shadow-[0_0_15px_rgba(198,255,0,0.15)]"
                          : "border-zinc-800 bg-transparent text-white hover:bg-zinc-900 border"
                      }`}
                    >
                      {plan.buttonText}
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
