"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DynamicSky } from "@/components/landing/DynamicSky";
import { Road } from "@/components/landing/Road";
import { AnimatedCar } from "@/components/landing/AnimatedCar";

export default function LandingPage() {
  return (
    <main className="relative h-dvh w-full overflow-hidden select-none">
      {/* Dynamic background */}
      <DynamicSky />

      {/* Content — center of screen */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 pb-40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center"
        >
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold font-[family-name:var(--font-display)] text-white mb-4 drop-shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Arthur Ardelino
          </motion.h1>

          <motion.p
            className="text-base md:text-lg text-white/70 mb-2 tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Desenvolvedor • Criador • Entusiasta de Tecnologia
          </motion.p>

          <motion.p
            className="text-sm md:text-base text-white/50 mb-10 italic"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            Transformando ideias em projetos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <Link
              href="/dashboard"
              id="enter-universe-button"
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 hover:border-white/30 rounded-full text-white font-medium text-base transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <span>Entrar no Universo</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-accent/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10" />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Road + Car at bottom */}
      <Road />
      <AnimatedCar />
    </main>
  );
}
