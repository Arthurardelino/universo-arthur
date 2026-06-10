"use client";

import { motion } from "motion/react";
import { PageHeader } from "@/components/shared/PageHeader";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Terminal, Target, Code, Pause, GraduationCap, ArrowRight, Wrench } from "lucide-react";

const techStack = ["Electron", "React", "TypeScript", "SQLite", "Node.js", "TailwindCSS"];

const lessons = [
  "Planejamento é tão importante quanto execução",
  "Escopo precisa ser definido e respeitado",
  "MVP primeiro, features depois",
  "Documentar decisões técnicas desde o início",
  "Não subestimar a complexidade de apps desktop",
];

const nextSteps = [
  "Redesenhar a arquitetura com base nas lições aprendidas",
  "Definir MVP com funcionalidades essenciais",
  "Migrar para Tauri para melhor performance",
  "Implementar sistema de plugins",
  "Criar beta fechado para testes",
];

export default function CyberDeskPage() {
  return (
    <div className="max-w-4xl">
      <PageHeader title="CyberDesk" description="Case study completo — da ideia à pausa e os próximos passos." accentColor="#14b8a6" />

      {/* History */}
      <AnimatedSection className="mb-10">
        <div className="glass rounded-2xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-teal-500/5 rounded-full blur-3xl" />
          <div className="flex items-center gap-2 mb-4">
            <Terminal className="w-5 h-5 text-teal-400" />
            <h2 className="text-xl font-bold font-[family-name:var(--font-display)] text-text-primary">A História</h2>
          </div>
          <p className="text-text-secondary leading-relaxed mb-4">
            O CyberDesk nasceu de uma necessidade pessoal: ter um ambiente de trabalho digital que reunisse todas as
            ferramentas que uso diariamente em um único lugar. A ideia era criar um desktop virtual, acessível de
            qualquer dispositivo, com terminal integrado, gerenciador de arquivos, editor de código e painel de
            monitoramento.
          </p>
          <p className="text-text-secondary leading-relaxed">
            O projeto começou em março de 2024 como um experimento com Electron e React. O progresso inicial foi
            empolgante — em poucas semanas, já havia um protótipo funcional com as funcionalidades básicas.
          </p>
        </div>
      </AnimatedSection>

      {/* Objective */}
      <AnimatedSection className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Target className="w-5 h-5 text-teal-400" />
          <h2 className="text-xl font-bold font-[family-name:var(--font-display)] text-text-primary">Objetivo</h2>
        </div>
        <div className="glass rounded-xl p-6">
          <p className="text-text-secondary leading-relaxed">
            Criar um ambiente de trabalho virtual que funcionasse como um hub de produtividade pessoal,
            integrando ferramentas de desenvolvimento, monitoramento de infraestrutura e gestão de projetos
            em uma interface unificada e elegante.
          </p>
        </div>
      </AnimatedSection>

      {/* Technologies */}
      <AnimatedSection className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Code className="w-5 h-5 text-teal-400" />
          <h2 className="text-xl font-bold font-[family-name:var(--font-display)] text-text-primary">Tecnologias Utilizadas</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <span key={tech} className="px-4 py-2 rounded-xl glass text-sm font-medium text-text-primary">
              {tech}
            </span>
          ))}
        </div>
      </AnimatedSection>

      {/* Reason for pause */}
      <AnimatedSection className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Pause className="w-5 h-5 text-warning" />
          <h2 className="text-xl font-bold font-[family-name:var(--font-display)] text-text-primary">Motivo da Pausa</h2>
        </div>
        <div className="glass rounded-xl p-6 border-l-4 border-warning">
          <p className="text-text-secondary leading-relaxed mb-3">
            O projeto foi pausado por uma combinação de fatores: o escopo cresceu além do planejado,
            outras prioridades profissionais surgiram (fundação da Templaty), e algumas decisões
            técnicas tomadas no início precisavam ser revisadas.
          </p>
          <p className="text-text-secondary leading-relaxed">
            A pausa não é um abandono — é uma oportunidade para replanejar com mais experiência e conhecimento.
          </p>
        </div>
      </AnimatedSection>

      {/* Lessons learned */}
      <AnimatedSection className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <GraduationCap className="w-5 h-5 text-teal-400" />
          <h2 className="text-xl font-bold font-[family-name:var(--font-display)] text-text-primary">Lições Aprendidas</h2>
        </div>
        <div className="space-y-2">
          {lessons.map((lesson, i) => (
            <motion.div
              key={i}
              className="glass rounded-xl px-5 py-3 flex items-center gap-3"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <span className="text-teal-400 text-sm font-bold">{i + 1}.</span>
              <span className="text-text-secondary text-sm">{lesson}</span>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      {/* Next steps */}
      <AnimatedSection>
        <div className="flex items-center gap-2 mb-4">
          <Wrench className="w-5 h-5 text-teal-400" />
          <h2 className="text-xl font-bold font-[family-name:var(--font-display)] text-text-primary">Próximos Passos</h2>
        </div>
        <div className="space-y-2">
          {nextSteps.map((step, i) => (
            <motion.div
              key={i}
              className="glass rounded-xl px-5 py-3 flex items-center gap-3"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <ArrowRight className="w-4 h-4 text-teal-400 shrink-0" />
              <span className="text-text-secondary text-sm">{step}</span>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
}
