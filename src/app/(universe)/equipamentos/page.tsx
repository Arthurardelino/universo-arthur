"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { equipment, equipmentCategories } from "@/data/equipment";
import { PageHeader } from "@/components/shared/PageHeader";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Monitor, Smartphone, Tablet, Camera, Keyboard, Package, Calendar } from "lucide-react";
import { formatDate } from "@/utils/formatters";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  computador: Monitor,
  celular: Smartphone,
  tablet: Tablet,
  camera: Camera,
  periferico: Keyboard,
};

export default function EquipamentosPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const filtered = activeCategory === "all" ? equipment : equipment.filter((e) => e.category === activeCategory);

  return (
    <div>
      <PageHeader title="Equipamentos" description="Meu setup, dispositivos e periféricos." accentColor="#f59e0b" />

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {equipmentCategories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              activeCategory === cat.key
                ? "bg-warning/15 text-warning border border-warning/30"
                : "glass text-text-secondary hover:text-text-primary"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Equipment grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {filtered.map((item, index) => {
            const Icon = categoryIcons[item.category] || Package;
            return (
              <AnimatedSection key={item.id} delay={index * 0.05}>
                <div className="glass rounded-2xl p-6 h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-warning" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-text-primary">{item.name}</h3>
                      <div className="flex items-center gap-1.5 text-xs text-text-muted mt-0.5">
                        <Calendar className="w-3 h-3" />
                        {formatDate(item.acquisitionDate)}
                      </div>
                    </div>
                  </div>

                  {/* Specs */}
                  <div className="space-y-2 mb-4">
                    {item.specs.map((spec) => (
                      <div key={spec.label} className="flex items-center justify-between text-sm">
                        <span className="text-text-muted">{spec.label}</span>
                        <span className="text-text-primary font-medium">{spec.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Notes */}
                  {item.notes && (
                    <p className="text-xs text-text-muted italic border-t border-border pt-3 mt-3">
                      {item.notes}
                    </p>
                  )}
                </div>
              </AnimatedSection>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
