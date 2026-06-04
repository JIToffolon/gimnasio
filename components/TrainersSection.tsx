"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Trophy } from "lucide-react"

const Instagram = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

const Twitter = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
)

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const trainers = [
  {
    id: "marcus",
    name: "MARCUS VANCE",
    role: "Head Coach & Fundador",
    image: "/assets/trainer_marcus.png",
    specialty: "CrossFit & Olympic Lifting",
    bio: "Ex-competidor regional de CrossFit con más de 10 años entrenando atletas de alto rendimiento.",
    certifications: ["CrossFit L-3 Certified", "USA Weightlifting L-2", "Nutrición Deportiva (ISSN)"],
    socials: { instagram: "#", twitter: "#", linkedin: "#" },
  },
  {
    id: "elena",
    name: "ELENA ROSTOVA",
    role: "Coordinadora de Fuerza",
    image: "/assets/trainer_elena.png",
    specialty: "Powerlifting & Conditioning",
    bio: "Especialista en biomecánica aplicada a la hipertrofia y fuerza máxima. Dedicada a optimizar movimientos libres.",
    certifications: ["Fisioterapeuta (M.N.)", "NSCA-CSCS Certified", "Powerlifting Coach L-1"],
    socials: { instagram: "#", twitter: "#", linkedin: "#" },
  },
  {
    id: "damian",
    name: "DAMIAN COLE",
    role: "Instructor de Combate",
    image: "/assets/trainer_damian.png",
    specialty: "Boxing & High-Intensity Cardio",
    bio: "Ex-boxeador amateur con enfoque en la combinación de técnicas de golpeo y acondicionamiento metabólico continuo.",
    certifications: ["AIBA Boxing Coach", "Kettlebell Instructor", "HIIT Specialist (NASM)"],
    socials: { instagram: "#", twitter: "#", linkedin: "#" },
  },
]

export default function TrainersSection() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 80,
        damping: 15,
      },
    },
  }

  return (
    <section id="entrenadores" className="relative bg-[#08080a] py-24 sm:py-32 overflow-hidden">
      {/* Light highlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[500px] w-[500px] rounded-full bg-[#c6ff00]/1 opacity-5 blur-[150px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#c6ff00]">
            MENTES DETRÁS DEL PODER
          </span>
          <h2 className="font-heading-italic text-4xl sm:text-6xl text-white mt-2">
            COACHES DE <span className="text-[#c6ff00]">ÉLITE</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-sm sm:text-base font-medium max-w-xl">
            No son solo instructores, son mentores de alto rendimiento comprometidos con tu progreso y técnica perfecta.
          </p>
        </div>

        {/* Trainers Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 gap-8 md:grid-cols-3"
        >
          {trainers.map((trainer) => (
            <motion.div
              key={trainer.id}
              variants={cardVariants}
              className="group relative flex flex-col overflow-hidden rounded-xl bg-[#0e0e11] border border-zinc-800/80 transition-all duration-300 hover:border-[#c6ff00]/40 hover:shadow-[0_0_20px_rgba(198,255,0,0.05)]"
            >
              {/* Photo Area */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-zinc-950">
                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-103 group-hover:brightness-95"
                />

                {/* Overlaid Socials */}
                <div className="absolute top-4 right-4 z-20 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={trainer.socials.instagram}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/80 text-zinc-300 hover:text-[#c6ff00] hover:bg-black transition-all border border-zinc-800"
                  >
                    <Instagram className="size-4" />
                  </a>
                  <a
                    href={trainer.socials.twitter}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/80 text-zinc-300 hover:text-[#c6ff00] hover:bg-black transition-all border border-zinc-800"
                  >
                    <Twitter className="size-4" />
                  </a>
                  <a
                    href={trainer.socials.linkedin}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/80 text-zinc-300 hover:text-[#c6ff00] hover:bg-black transition-all border border-zinc-800"
                  >
                    <Linkedin className="size-4" />
                  </a>
                </div>

                {/* Role badge */}
                <div className="absolute bottom-4 left-4 z-20 rounded-md bg-[#050505]/90 border border-zinc-800 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#c6ff00]">
                  {trainer.role}
                </div>
              </div>

              {/* Info Area */}
              <div className="flex flex-col flex-1 p-6">
                <div className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
                  {trainer.specialty}
                </div>
                <h3 className="font-heading-italic text-2xl text-white mt-1 tracking-wide">
                  {trainer.name}
                </h3>
                <p className="mt-3 text-xs text-zinc-400 font-medium leading-relaxed flex-1">
                  {trainer.bio}
                </p>

                {/* Certifications badges */}
                <div className="mt-6 border-t border-zinc-800/80 pt-4">
                  <div className="flex items-center gap-1.5 text-zinc-500 text-[10px] font-bold uppercase tracking-wider mb-2">
                    <Trophy className="size-3 text-[#c6ff00]" /> Certificaciones
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {trainer.certifications.map((cert, idx) => (
                      <span
                        key={idx}
                        className="rounded bg-zinc-900 border border-zinc-800/80 px-2 py-0.5 text-[9px] font-semibold text-zinc-300"
                      >
                        {cert}
                      </span>
                    ))}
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
