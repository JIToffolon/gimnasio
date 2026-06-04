"use client"

import React, { useState } from "react"
import { Dumbbell, MapPin, Phone, Mail, Clock } from "lucide-react"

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

const Youtube = (props: React.SVGProps<SVGSVGElement>) => (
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
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
    <polygon points="10 15 15 12 10 9" />
  </svg>
)

const Facebook = (props: React.SVGProps<SVGSVGElement>) => (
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
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function Footer() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubscribed(true)
    setTimeout(() => {
      setEmail("")
      setSubscribed(false)
    }, 3000)
  }

  return (
    <footer className="relative bg-[#050505] border-t border-zinc-900 pt-16 pb-8 text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4 pb-12 border-b border-zinc-900">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-[#c6ff00] text-black">
                <Dumbbell className="size-4 rotate-[-45deg]" />
              </div>
              <span className="font-heading-italic text-xl tracking-widest text-white">
                APEX<span className="text-[#c6ff00]">.</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed max-w-xs">
              Construyendo la comunidad de fitness más fuerte y apasionada de la región. No busques excusas, busca resultados.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 hover:text-[#c6ff00] hover:border-[#c6ff00]/40 transition-all text-zinc-300"
              >
                <Instagram className="size-4" />
              </a>
              <a
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 hover:text-[#c6ff00] hover:border-[#c6ff00]/40 transition-all text-zinc-300"
              >
                <Youtube className="size-4" />
              </a>
              <a
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 hover:text-[#c6ff00] hover:border-[#c6ff00]/40 transition-all text-zinc-300"
              >
                <Facebook className="size-4" />
              </a>
            </div>
          </div>

          {/* Opening Hours Col */}
          <div className="space-y-4">
            <h4 className="font-heading-italic text-sm text-white tracking-widest">
              HORARIOS DE APERTURA
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center gap-2">
                <Clock className="size-4 text-[#c6ff00] shrink-0" />
                <div>
                  <span className="text-zinc-200 block font-semibold">Lunes a Viernes</span>
                  <span className="text-zinc-500">6:00 - 23:00 hs</span>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="size-4 text-[#c6ff00] shrink-0" />
                <div>
                  <span className="text-zinc-200 block font-semibold">Sábados</span>
                  <span className="text-zinc-500">8:00 - 20:00 hs</span>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="size-4 text-[#c6ff00] shrink-0" />
                <div>
                  <span className="text-zinc-200 block font-semibold">Domingos y Feriados</span>
                  <span className="text-zinc-500">9:00 - 18:00 hs</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Location & Contact Col */}
          <div className="space-y-4">
            <h4 className="font-heading-italic text-sm text-white tracking-widest">
              UBICACIÓN & CONTACTO
            </h4>
            <ul className="space-y-3.5 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin className="size-4 text-[#c6ff00] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Av. Corrientes 1234, Ciudad Autónoma de Buenos Aires, Argentina
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 text-[#c6ff00] shrink-0" />
                <span>+54 11 4567-8910</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 text-[#c6ff00] shrink-0" />
                <span>contacto@apexathletics.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Col */}
          <div className="space-y-4">
            <h4 className="font-heading-italic text-sm text-white tracking-widest">
              COMUNIDAD APEX
            </h4>
            <p className="text-xs leading-relaxed">
              Suscríbete para recibir consejos de entrenamiento, eventos especiales y promociones exclusivas.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input
                required
                type="email"
                placeholder="Tu email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-9 border-zinc-800 bg-[#0e0e11] text-xs text-zinc-100 placeholder:text-zinc-600 focus-visible:border-[#c6ff00] focus-visible:ring-[#c6ff00]/20"
              />
              <Button
                type="submit"
                disabled={subscribed}
                className="h-9 bg-[#c6ff00] text-black hover:bg-[#b0e600] font-bold text-xs px-3 uppercase shrink-0 cursor-pointer"
              >
                {subscribed ? "Listo" : "Unirse"}
              </Button>
            </form>
          </div>

        </div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[10px] sm:text-xs">
          <p>© {new Date().getFullYear()} APEX Athletics. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors">Políticas de Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos de Servicio</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
