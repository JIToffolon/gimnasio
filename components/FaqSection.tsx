"use client"

import React from "react"
import { HelpCircle } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "¿Puedo tomar una clase de prueba gratis?",
    answer: "¡Por supuesto! Ofrecemos una clase de prueba 100% gratuita en cualquiera de nuestras disciplinas (CrossFit, Spinning, Boxeo o Musculación). Solo haz clic en 'Únete Ahora', completa el formulario seleccionando 'Clase de Prueba' y te contactaremos para agendar tu horario.",
  },
  {
    question: "¿Qué beneficios exclusivos incluye el Plan PRO?",
    answer: "El Plan PRO es nuestra opción recomendada. Te otorga acceso 24/7 a las instalaciones, pases ilimitados a todas nuestras clases grupales guiadas, rutinas personalizadas actualizadas mensualmente, bioimpedancia/evaluación física mensual y libre acceso a cualquiera de nuestras sucursales activas.",
  },
  {
    question: "¿Cobran matrícula de inscripción o existen contratos de permanencia?",
    answer: "No. En APEX creemos en la libertad de entrenamiento. No cobramos costos de matrícula oculta ni te atamos a contratos a largo plazo. Pagas tu membresía mes a mes (o de forma anual con descuento) y puedes pausar o cancelar cuando lo desees sin penalizaciones.",
  },
  {
    question: "¿Contais con estacionamiento propio para socios?",
    answer: "Sí, todas nuestras sucursales cuentan con estacionamiento privado subterráneo gratuito para socios activos durante un máximo de 3 horas por día. Solo debes registrar tu matrícula o validar tu ticket de acceso en la recepción principal.",
  },
  {
    question: "¿Siempre hay instructores en la sala de musculación para ayudarme?",
    answer: "Sí, siempre contamos con coaches de piso certificados durante todo nuestro horario operativo. Ellos se encargarán de guiarte con tu rutina, corregir tu técnica de ejecución para evitar lesiones y asistirte en levantamientos pesados.",
  },
]

export default function FaqSection() {
  return (
    <section id="faqs" className="relative bg-[#08080a] py-24 sm:py-32 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[400px] w-[400px] rounded-full bg-[#c6ff00]/1 opacity-5 blur-[120px]" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <HelpCircle className="size-8 text-[#c6ff00] mb-3" />
          <span className="text-xs font-bold uppercase tracking-widest text-[#c6ff00]">
            RESOLVEMOS TUS DUDAS
          </span>
          <h2 className="font-heading-italic text-4xl sm:text-6xl text-white mt-2">
            PREGUNTAS <span className="text-[#c6ff00]">FRECUENTES</span>
          </h2>
        </div>

        {/* FAQs Accordion */}
        <div className="rounded-xl border border-zinc-800 bg-[#0e0e11] p-6 shadow-2xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`faq-${idx}`}
                className="border-zinc-800/80 last:border-b-0 py-1"
              >
                <AccordionTrigger className="text-left font-heading-italic text-lg text-white hover:text-[#c6ff00] hover:no-underline focus-visible:ring-0 focus-visible:border-[#c6ff00] transition-colors py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-zinc-400 text-xs sm:text-sm leading-relaxed pt-1 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
