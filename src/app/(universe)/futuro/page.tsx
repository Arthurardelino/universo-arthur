"use client";

import { motion } from "motion/react";
import { timeline } from "@/data/timeline";
import { PageHeader } from "@/components/shared/PageHeader";
import { Check, Circle, Rocket } from "lucide-react";

export default function FuturoPage() {
  return (
    <div className="max-w-3xl">
      <PageHeader title="Futuro" description="Minha timeline de metas, sonhos e visão de longo prazo." accentColor="#a855f7" />

      {/* Timeline */}
      <div className="relative mt-8">
        {/* Center line */}
        <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-purple-500 to-purple-900" />

        <div className="space-y-10">
          {timeline.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="relative pl-16 md:pl-20"
            >
              {/* Node */}
              <div
                className={`absolute left-[14px] md:left-[22px] top-1 w-[22px] h-[22px] rounded-full flex items-center justify-center ${
                  item.completed
                    ? "bg-accent shadow-[0_0_15px_rgba(99,102,241,0.4)]"
                    : "bg-background border-2 border-purple-500/40"
                }`}
              >
                {item.completed ? (
                  <Check className="w-3 h-3 text-white" />
                ) : (
                  <Circle className="w-2 h-2 text-purple-500/60" />
                )}
              </div>

              {/* Year badge */}
              <motion.span
                className={`inline-block text-sm font-bold mb-2 ${
                  item.completed ? "text-accent-light" : "text-purple-400/70"
                }`}
                whileHover={{ scale: 1.05 }}
              >
                {item.year}
              </motion.span>

              {/* Card */}
              <div
                className={`glass rounded-xl p-5 transition-all duration-300 hover:shadow-lg ${
                  item.completed
                    ? "border-accent/20 hover:border-accent/40"
                    : "border-border hover:border-purple-500/20"
                }`}
              >
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-semibold text-text-primary">{item.title}</h3>
                  {item.completed && (
                    <span className="px-2 py-0.5 rounded-full bg-accent/15 text-accent-light text-xs font-medium">
                      ✓ Concluído
                    </span>
                  )}
                </div>
                <p className="text-sm text-text-secondary mt-2 leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}

          {/* Future fade */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="relative pl-16 md:pl-20"
          >
            <div className="absolute left-[14px] md:left-[22px] top-1 w-[22px] h-[22px] rounded-full bg-background border-2 border-purple-500/20 flex items-center justify-center">
              <Rocket className="w-3 h-3 text-purple-400/40" />
            </div>
            <p className="text-sm text-text-muted italic pt-1">E a jornada continua...</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
