import type { Idea } from "@/types";

export const ideas: Idea[] = [
  {
    id: "i1",
    name: "Dashboard Financeiro Pessoal",
    description: "Aplicação para rastrear gastos, investimentos e metas financeiras com visualizações interativas e integração bancária.",
    status: "planejamento",
    tags: ["Finanças", "Dashboard", "API"],
    createdAt: "2025-01-15",
  },
  {
    id: "i2",
    name: "Bot de Automação Discord",
    description: "Bot multi-funcional para gerenciar servidores Discord com comandos customizáveis, música e moderação automática.",
    status: "desenvolvimento",
    tags: ["Discord", "Bot", "Node.js"],
    createdAt: "2025-02-10",
  },
  {
    id: "i3",
    name: "CLI para Deploy Automatizado",
    description: "Ferramenta de linha de comando para simplificar deploys em múltiplos servidores com rollback automático.",
    status: "pesquisa",
    tags: ["DevOps", "CLI", "Automação"],
    createdAt: "2025-03-05",
  },
  {
    id: "i4",
    name: "Plataforma de Cursos",
    description: "Sistema completo de ensino online com vídeo-aulas, exercícios interativos e certificações.",
    status: "planejamento",
    tags: ["Educação", "SaaS", "Vídeo"],
    createdAt: "2025-04-20",
  },
  {
    id: "i5",
    name: "App de Hábitos",
    description: "Aplicativo mobile para rastreamento de hábitos com gamificação e estatísticas detalhadas.",
    status: "pausado",
    tags: ["Mobile", "Produtividade", "Gamificação"],
    createdAt: "2024-11-08",
  },
  {
    id: "i6",
    name: "Home Lab Monitor",
    description: "Dashboard centralizado para monitorar todos os dispositivos e serviços do home lab.",
    status: "concluido",
    tags: ["Infraestrutura", "Monitoramento", "IoT"],
    createdAt: "2024-08-15",
  },
  {
    id: "i7",
    name: "Gerador de Portfólios",
    description: "Ferramenta que gera portfólios profissionais automaticamente a partir de um perfil GitHub.",
    status: "pesquisa",
    tags: ["GitHub", "Automação", "Web"],
    createdAt: "2025-05-01",
  },
  {
    id: "i8",
    name: "API de Notificações Unificada",
    description: "Serviço centralizado para enviar notificações via email, SMS, push e webhooks.",
    status: "planejamento",
    tags: ["API", "Notificações", "Microserviço"],
    createdAt: "2025-05-20",
  },
];

export const ideaStatusConfig = {
  planejamento: { label: "Planejamento", color: "#6366f1" },
  pesquisa: { label: "Pesquisa", color: "#f59e0b" },
  desenvolvimento: { label: "Desenvolvimento", color: "#22c55e" },
  pausado: { label: "Pausado", color: "#8888a0" },
  concluido: { label: "Concluído", color: "#14b8a6" },
};
