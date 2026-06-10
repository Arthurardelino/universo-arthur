"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { projects } from "@/data/projects";
import { PageHeader } from "@/components/shared/PageHeader";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { ExternalLink, ArrowRight } from "lucide-react";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

const tabs = [
  { key: "completed", label: "Concluídos" },
  { key: "active", label: "Ativos" },
  { key: "future", label: "Futuros" },
] as const;

export default function ProjetosPage() {
  const [activeTab, setActiveTab] = useState<"completed" | "active" | "future">("completed");
  const filtered = projects.filter((p) => p.status === activeTab);

  return (
    <div>
      <PageHeader title="Projetos" description="Do conceito à realidade — meus projetos e ideias." accentColor="#8b5cf6" />

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl bg-surface/80 border border-border w-fit mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`relative px-5 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
              activeTab === tab.key ? "text-white" : "text-text-secondary hover:text-text-primary"
            }`}
          >
            {activeTab === tab.key && (
              <motion.div
                layoutId="activeProjectTab"
                className="absolute inset-0 bg-accent/20 border border-accent/30 rounded-lg"
                transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
            <span className="relative z-10 ml-2 text-xs text-text-muted">
              ({projects.filter((p) => p.status === tab.key).length})
            </span>
          </button>
        ))}
      </div>

      {/* Projects grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {filtered.map((project, index) => (
            <AnimatedSection key={project.slug} delay={index * 0.05}>
              <Link
                href={`/projetos/${project.slug}`}
                className="group block glass glass-hover rounded-2xl p-6 transition-all duration-300 hover:shadow-lg relative overflow-hidden h-full"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl translate-x-8 -translate-y-8 group-hover:bg-purple-500/10 transition-colors" />

                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-text-primary group-hover:text-accent-light transition-colors">
                    {project.name}
                  </h3>
                  <ArrowRight className="w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1" />
                </div>

                <p className="text-text-secondary text-sm leading-relaxed mb-4">{project.description}</p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-accent/10 text-accent-light text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Highlights */}
                {project.highlights && (
                  <div className="flex flex-wrap gap-2">
                    {project.highlights.map((h) => (
                      <span key={h} className="text-xs text-text-muted">• {h}</span>
                    ))}
                  </div>
                )}

                {/* Links */}
                {project.links && (
                  <div className="flex gap-3 mt-4 pt-4 border-t border-border">
                    {project.links.map((link) => (
                      <span
                        key={link.label}
                        className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-accent-light transition-colors"
                      >
                        {link.label === "GitHub" ? <GithubIcon className="w-3.5 h-3.5" /> : <ExternalLink className="w-3.5 h-3.5" />}
                        {link.label}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            </AnimatedSection>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
