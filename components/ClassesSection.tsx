"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Calendar, Clock, ArrowUpRight } from "lucide-react"

interface ClassesSectionProps {
  onJoinClick: (plan?: string) => void;
}

const disciplines = [
  {
    id: "crossfit",
    title: "CROSSFIT",
    image: "/assets/class_crossfit.png",
    description: "Acondicionamiento físico de alta intensidad que combina gimnasia, halterofilia y resistencia. Desafía tu fuerza y capacidad cardiovascular.",
    schedule: "Lun - Sáb: 7:00 | 9:00 | 18:00 | 20:00",
    intensity: "Alta / Extrema",
  },
  {
    id: "spinning",
    title: "SPINNING",
    image: "/assets/class_spinning.png",
    description: "Sesiones de ciclismo de interior guiadas por música vibrante. Quema calorías al máximo mientras mejoras tu resistencia aeróbica.",
    schedule: "Mar - Jue: 8:00 | 19:00 | 20:00",
    intensity: "Media - Alta",
  },
  {
    id: "powerlifting",
    title: "POWERLIFTING",
    image: "/assets/class_powerlifting.png",
    description: "Enfocado en el aumento de la fuerza bruta y técnica de levantamientos principales: sentadilla, press de banca y peso muerto.",
    schedule: "Lun - Vie: 6:00 a 22:00 (Libre)",
    intensity: "Alta",
  },
  {
    id: "boxing",
    title: "BOXEO & COMBAT",
    image: "/assets/class_boxing.png",
    description: "Aprende técnicas reales de golpeo, esquiva y juego de pies mientras realizas un acondicionamiento cardiovascular insuperable.",
    schedule: "Lun - Mié - Vie: 19:30 | 21:00",
    intensity: "Alta",
  },
]

export default function ClassesSection({ onJoinClick }: ClassesSectionProps) {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 70,
        damping: 15,
      },
    },
  }

  return (
    <section id="clases" className="relative bg-[#050505] py-24 sm:py-32 overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-0 right-0 -z-10 h-96 w-96 rounded-full bg-[#c6ff00]/2 opacity-5 blur-[120px]" />
      <div className="absolute bottom-0 left-0 -z-10 h-96 w-96 rounded-full bg-[#c6ff00]/1 opacity-5 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-800/80 pb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#c6ff00]">
              ENTRENA CON ELITE
            </span>
            <h2 className="font-heading-italic text-4xl sm:text-6xl text-white mt-2">
              DISCIPLINAS DE <span className="text-[#c6ff00]">PODER</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400 font-medium">
            Nuestros programas están diseñados para llevar tu rendimiento físico a niveles impensables. Elige tu arena y rompe tus marcas personales.
          </p>
        </div>

        {/* Classes Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {disciplines.map((discipline) => (
            <motion.div
              key={discipline.id}
              variants={cardVariants}
              className="group relative h-[450px] w-full overflow-hidden rounded-xl bg-zinc-900 border border-zinc-800/60 cursor-pointer"
              onClick={() => onJoinClick(`clase-gratis`)}
            >
              {/* Class Image */}
              <Image
                src={discipline.image}
                alt={discipline.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:opacity-40 opacity-70"
              />

              {/* Black Gradient overlays */}
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/40 to-transparent transition-all duration-300 group-hover:from-black group-hover:via-black/85 group-hover:to-black/30" />

              {/* Content Container */}
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-6">
                {/* Title */}
                <h3 className="font-heading-italic text-2xl sm:text-3xl text-white tracking-wider transition-transform duration-300 group-hover:-translate-y-2 flex items-center gap-2">
                  {discipline.title}
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#c6ff00]">
                    <ArrowUpRight className="size-5" />
                  </span>
                </h3>

                {/* Always visible intensity tag */}
                <span className="mt-1.5 self-start rounded bg-zinc-900/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#c6ff00] border border-zinc-800">
                  Intensidad: {discipline.intensity}
                </span>

                {/* Hidden description revealed on hover */}
                <div className="h-0 opacity-0 overflow-hidden transition-all duration-300 ease-in-out group-hover:h-auto group-hover:opacity-100 group-hover:mt-4">
                  <p className="text-xs text-zinc-400 leading-relaxed font-medium">
                    {discipline.description}
                  </p>

                  <div className="mt-4 space-y-2 border-t border-zinc-800/80 pt-4 text-[11px] text-zinc-400 font-semibold">
                    <div className="flex items-center gap-2">
                      <Clock className="size-3.5 text-[#c6ff00]" />
                      <span>{discipline.schedule}</span>
                    </div>
                  </div>

                  <div className="mt-6 flex w-full items-center justify-center rounded-lg bg-[#c6ff00] py-2 text-center text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-[#b0e600]">
                    Reservar Clase Gratis
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
