import type { Metadata } from "next";
import { Montserrat, Oswald } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "APEX ATHLETICS | Supera Tus Límites - Gimnasio de Alto Rendimiento",
  description: "Únete a APEX ATHLETICS. Clases de CrossFit, Powerlifting, Spinning y Boxeo con entrenadores de élite. Membresías personalizadas y acceso 24/7. Comienza hoy tu cambio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${montserrat.variable} ${oswald.variable} h-full antialiased dark`}
      style={{ colorScheme: "dark" }}
    >
      <body className="min-h-full flex flex-col bg-[#050505] text-zinc-100 font-sans selection:bg-[#c6ff00] selection:text-black">
        {children}
      </body>
    </html>
  );
}
