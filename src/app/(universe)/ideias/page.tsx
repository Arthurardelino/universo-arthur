"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ideas, ideaStatusConfig } from "@/data/ideas";
import { PageHeader } from "@/components/shared/PageHeader";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Lightbulb, Filter } from "lucide-react";

const statusFilters = [
  { key: "all", label: "Todas" },
  { key: "planejamento", label: "Planejamento" },
  { key: "pesquisa", label: "Pesquisa" },
  { key: "desenvolvimento", label: "Desenvolvimento" },
  { key: "pausado", label: "Pausado" },
  { key: "concluido", label: "Concluído" },
];

export default function IdeiasPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const filtered = activeFilter === "all" ? ideas : ideas.filter((i) => i.status === activeFilter);

  return (
    <div>
      <PageHeader title="Ideias" description="Uma biblioteca de ideias, inovações e experimentos." accentColor="#eab308" />

      {/* Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {statusFilters.map((filter) => {
          const config = filter.key !== "all" ? ideaStatusConfig[filter.key as keyof typeof ideaStatusConfig] : null;
          return (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeFilter === filter.key
                  ? "border"
                  : "glass text-text-secondary hover:text-text-primary"
              }`}
              style={
                activeFilter === filter.key
                  ? {
                      backgroundColor: `${config?.color || "#eab308"}15`,
                      color: config?.color || "#eab308",
                      borderColor: `${config?.color || "#eab308"}30`,
                    }
                  : undefined
              }
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Ideas grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {filtered.map((idea, index) => {
            const statusConfig = ideaStatusConfig[idea.status];
            return (
              <AnimatedSection key={idea.id} delay={index * 0.05}>
                <div className="glass glass-hover rounded-2xl p-5 h-full flex flex-col transition-all duration-300">
                  <div className="flex items-start justify-between mb-3">
                    <Lightbulb className="w-5 h-5 text-warning shrink-0" />
                    <span
                      className="px-2.5 py-0.5 rounded-full text-xs font-medium border"
                      style={{
                        backgroundColor: `${statusConfig.color}15`,
                        color: statusConfig.color,
                        borderColor: `${statusConfig.color}25`,
                      }}
                    >
                      {statusConfig.label}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-text-primary mb-2">{idea.name}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed flex-1">{idea.description}</p>

                  {idea.tags && (
                    <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-border">
                      {idea.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 rounded-md bg-surface-hover text-text-muted text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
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
