"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  User, FolderKanban, Server, Gamepad2, Music, Building2,
  Monitor, Lightbulb, Terminal, Rocket, Mail,
} from "lucide-react";
import { navigationItems } from "@/data/navigation";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  User, FolderKanban, Server, Gamepad2, Music, Building2,
  Monitor, Lightbulb, Terminal, Rocket, Mail,
};

export default function DashboardPage() {
  return (
    <div>
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <h1 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-display)] text-text-primary mb-2">
          Bem-vindo ao <span className="gradient-text">Universo</span>
        </h1>
        <p className="text-text-secondary text-base md:text-lg">
          Explore minha trajetória, projetos, infraestrutura e visão de futuro.
        </p>
      </motion.div>

      {/* Navigation cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {navigationItems.map((item, index) => {
          const Icon = iconMap[item.icon];
          return (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <Link
                href={item.href}
                id={`nav-card-${item.href.replace("/", "")}`}
                className="group block p-5 rounded-2xl glass glass-hover transition-all duration-300 hover:shadow-lg relative overflow-hidden"
              >
                {/* Accent glow on hover */}
                <div
                  className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-2xl -translate-y-8 translate-x-8"
                  style={{ backgroundColor: item.color }}
                />

                {/* Icon */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${item.color}15` }}
                >
                  {Icon && <span style={{ color: item.color }}><Icon className="w-5 h-5" /></span>}
                </div>

                {/* Text */}
                <h3 className="text-text-primary font-semibold text-sm mb-1 group-hover:text-white transition-colors">
                  {item.label}
                </h3>
                <p className="text-text-muted text-xs leading-relaxed">
                  {item.description}
                </p>

                {/* Bottom bar accent */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ backgroundColor: item.color }}
                />
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
