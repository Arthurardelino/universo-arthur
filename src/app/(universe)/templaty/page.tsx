"use client";

import { motion } from "motion/react";
import { PageHeader } from "@/components/shared/PageHeader";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Building2, Target, Briefcase, Map, Code, Globe, Palette, Shield } from "lucide-react";

const services = [
  { icon: Code, title: "Desenvolvimento Web", description: "Sites, aplicações web e sistemas completos sob medida." },
  { icon: Globe, title: "Infraestrutura & DevOps", description: "Servidores, containers, CI/CD e monitoramento." },
  { icon: Palette, title: "Design de Interfaces", description: "UI/UX moderno, responsivo e focado em experiência." },
  { icon: Shield, title: "Consultoria Técnica", description: "Análise, arquitetura e decisões estratégicas de tecnologia." },
];

const roadmap = [
  { year: "2024", title: "Fundação", description: "Registro da empresa e primeiros clientes.", done: true },
  { year: "2025", title: "Consolidação", description: "Portfolio robusto e processos definidos.", done: true },
  { year: "2026", title: "Expansão", description: "Novos serviços, parcerias e crescimento da base de clientes.", done: false },
  { year: "2027", title: "Equipe", description: "Primeiro funcionário e escritório dedicado.", done: false },
  { year: "2028", title: "Produto", description: "Lançamento de produto SaaS próprio.", done: false },
];

export default function TemplatyPage() {
  return (
    <div>
      {/* Corporate header — different color scheme */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <div className="h-6 w-1 rounded-full bg-corporate-primary" />
          <h1 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-display)] text-text-primary">
            Templaty
          </h1>
        </div>
        <p className="text-text-secondary text-base md:text-lg ml-4 max-w-2xl">
          Soluções tecnológicas de alta qualidade para negócios que pensam no futuro.
        </p>
      </div>

      {/* Mission */}
      <AnimatedSection className="mb-10">
        <div className="rounded-2xl p-8 relative overflow-hidden border border-corporate-primary/20 bg-gradient-to-br from-corporate-primary/5 to-corporate-secondary/5">
          <div className="absolute top-0 right-0 w-48 h-48 bg-corporate-primary/5 rounded-full blur-3xl" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-corporate-primary" />
              <h2 className="text-lg font-semibold text-text-primary">Missão</h2>
            </div>
            <p className="text-text-secondary leading-relaxed">
              Transformar a maneira como empresas utilizam tecnologia, entregando soluções que combinam
              design excepcional, performance e código de qualidade. Nosso objetivo é ser referência em
              desenvolvimento web e infraestrutura no mercado brasileiro.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* History */}
      <AnimatedSection className="mb-10">
        <h2 className="text-xl font-bold font-[family-name:var(--font-display)] text-text-primary mb-4 flex items-center gap-2">
          <Building2 className="w-5 h-5 text-corporate-primary" />
          Nossa História
        </h2>
        <div className="glass rounded-xl p-6">
          <p className="text-text-secondary leading-relaxed mb-4">
            A Templaty nasceu da visão de que tecnologia de qualidade não deveria ser privilégio de grandes empresas.
            Fundada em 2024, começamos atendendo pequenos negócios que precisavam de presença digital profissional
            e infraestrutura confiável.
          </p>
          <p className="text-text-secondary leading-relaxed">
            Hoje, combinamos experiência em desenvolvimento fullstack, DevOps e design para entregar
            soluções completas — do conceito ao deploy — com a qualidade e atenção aos detalhes
            que normalmente só se encontra em grandes agências.
          </p>
        </div>
      </AnimatedSection>

      {/* Services */}
      <AnimatedSection className="mb-10">
        <h2 className="text-xl font-bold font-[family-name:var(--font-display)] text-text-primary mb-4 flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-corporate-primary" />
          Serviços
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="glass rounded-xl p-5 hover:border-corporate-primary/20 transition-colors"
              >
                <Icon className="w-8 h-8 text-corporate-primary mb-3" />
                <h3 className="text-base font-semibold text-text-primary mb-1">{service.title}</h3>
                <p className="text-sm text-text-secondary">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </AnimatedSection>

      {/* Roadmap */}
      <AnimatedSection>
        <h2 className="text-xl font-bold font-[family-name:var(--font-display)] text-text-primary mb-6 flex items-center gap-2">
          <Map className="w-5 h-5 text-corporate-primary" />
          Roadmap
        </h2>
        <div className="relative">
          <div className="absolute left-[22px] top-2 bottom-2 w-px bg-border" />
          <div className="space-y-6">
            {roadmap.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-12"
              >
                <div
                  className={`absolute left-[15px] top-1.5 w-[15px] h-[15px] rounded-full border-2 ${
                    item.done
                      ? "bg-corporate-primary border-corporate-primary"
                      : "bg-background border-border"
                  }`}
                />
                <span className="text-xs font-bold text-corporate-primary">{item.year}</span>
                <h4 className="text-base font-semibold text-text-primary">{item.title}</h4>
                <p className="text-sm text-text-secondary">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
