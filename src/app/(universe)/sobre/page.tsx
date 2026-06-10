"use client";

import { motion } from "motion/react";
import { aboutData } from "@/data/about";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { PageHeader } from "@/components/shared/PageHeader";
import { Code, Heart, Target, BookOpen } from "lucide-react";

export default function SobrePage() {
  return (
    <div className="max-w-4xl">
      <PageHeader title="Sobre Mim" description="Minha história, não meu currículo." accentColor="#6366f1" />

      {/* Intro */}
      <AnimatedSection className="mb-16">
        <div className="glass rounded-2xl p-8 md:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <h2 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-display)] text-text-primary mb-4">
            {aboutData.intro.greeting}
          </h2>
          <p className="text-accent-light text-lg mb-4">{aboutData.intro.tagline}</p>
          <p className="text-text-secondary leading-relaxed text-base">{aboutData.intro.summary}</p>
        </div>
      </AnimatedSection>

      {/* Story sections */}
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-border" />

        <div className="space-y-12">
          {aboutData.story.map((chapter, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div className="relative pl-12 md:pl-16">
                {/* Timeline dot */}
                <div className="absolute left-[10px] md:left-[18px] top-1 w-3 h-3 rounded-full bg-accent border-2 border-background" />

                {/* Period label */}
                <span className="inline-block text-xs font-medium text-accent-light bg-accent/10 px-3 py-1 rounded-full mb-3">
                  {chapter.period}
                </span>

                <h3 className="text-xl font-bold font-[family-name:var(--font-display)] text-text-primary mb-3">
                  {chapter.title}
                </h3>

                <p className="text-text-secondary leading-relaxed">{chapter.content}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      {/* Skills */}
      <AnimatedSection className="mt-16">
        <h2 className="text-2xl font-bold font-[family-name:var(--font-display)] text-text-primary mb-6 flex items-center gap-3">
          <Code className="w-6 h-6 text-accent" />
          Tecnologias
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {aboutData.skills.map((group) => (
            <div key={group.category} className="glass rounded-xl p-5">
              <h4 className="text-sm font-semibold text-accent-light mb-3">{group.category}</h4>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-lg bg-surface-hover text-text-secondary text-xs font-medium border border-border"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* Objectives */}
      <AnimatedSection className="mt-16">
        <h2 className="text-2xl font-bold font-[family-name:var(--font-display)] text-text-primary mb-6 flex items-center gap-3">
          <Target className="w-6 h-6 text-accent" />
          Objetivos
        </h2>
        <div className="glass rounded-xl p-6 space-y-3">
          {aboutData.objectives.map((obj, i) => (
            <motion.div
              key={i}
              className="flex items-start gap-3"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Heart className="w-4 h-4 text-accent mt-0.5 shrink-0" />
              <p className="text-text-secondary text-sm">{obj}</p>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
}
