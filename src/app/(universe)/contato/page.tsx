"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { PageHeader } from "@/components/shared/PageHeader";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Mail, Phone, Send, CheckCircle, ExternalLink } from "lucide-react";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

const contactLinks = [
  {
    platform: "LinkedIn",
    url: "https://linkedin.com/in/arthurardelino",
    icon: LinkedinIcon,
    color: "#0A66C2",
    label: "/in/arthurardelino",
  },
  {
    platform: "GitHub",
    url: "https://github.com/arthurardelino",
    icon: GithubIcon,
    color: "#f0f0f5",
    label: "@arthurardelino",
  },
  {
    platform: "Email",
    url: "mailto:contato@arthurardelino.dev",
    icon: Mail,
    color: "#ea4335",
    label: "contato@arthurardelino.dev",
  },
  {
    platform: "WhatsApp",
    url: "https://wa.me/5500000000000",
    icon: Phone,
    color: "#25D366",
    label: "Enviar mensagem",
  },
];

export default function ContatoPage() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    // Simulate sending
    await new Promise((r) => setTimeout(r, 1500));
    setSending(false);
    setSubmitted(true);
    setFormState({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="max-w-4xl">
      <PageHeader title="Contato" description="Vamos conversar? Escolha a melhor forma de me encontrar." accentColor="#ec4899" />

      {/* Contact links */}
      <AnimatedSection className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-12">
        {contactLinks.map((link, index) => {
          const Icon = link.icon;
          return (
            <motion.a
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group glass glass-hover rounded-xl p-5 flex items-center gap-4 transition-all duration-300"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${link.color}15` }}
              >
                <Icon className="w-5 h-5" style={{ color: link.color }} />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold text-text-primary">{link.platform}</h3>
                <p className="text-xs text-text-muted truncate">{link.label}</p>
              </div>
              <ExternalLink className="w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.a>
          );
        })}
      </AnimatedSection>

      {/* Contact form */}
      <AnimatedSection>
        <h2 className="text-xl font-bold font-[family-name:var(--font-display)] text-text-primary mb-4 flex items-center gap-2">
          <Send className="w-5 h-5 text-pink-400" />
          Enviar Mensagem
        </h2>

        <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 md:p-8 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-text-secondary mb-2">
                Nome
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-surface-alt border border-border text-text-primary text-sm placeholder-text-muted focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all"
                placeholder="Seu nome"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-text-secondary mb-2">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-surface-alt border border-border text-text-primary text-sm placeholder-text-muted focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all"
                placeholder="seu@email.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-text-secondary mb-2">
              Mensagem
            </label>
            <textarea
              id="contact-message"
              required
              rows={5}
              value={formState.message}
              onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl bg-surface-alt border border-border text-text-primary text-sm placeholder-text-muted focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all resize-none"
              placeholder="Escreva sua mensagem..."
            />
          </div>

          <div className="flex items-center gap-4">
            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent hover:bg-accent-dark text-white text-sm font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {sending ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Enviando...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Enviar Mensagem
                </>
              )}
            </button>

            {submitted && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 text-success text-sm"
              >
                <CheckCircle className="w-4 h-4" />
                Mensagem enviada com sucesso!
              </motion.div>
            )}
          </div>
        </form>
      </AnimatedSection>
    </div>
  );
}
