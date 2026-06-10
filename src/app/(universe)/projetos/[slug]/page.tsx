import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/PageHeader";
import { ExternalLink, Calendar, ArrowLeft } from "lucide-react";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}
import Link from "next/link";
import { formatDate } from "@/utils/formatters";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) return notFound();

  const statusLabels = { completed: "Concluído", active: "Em Andamento", future: "Futuro" };
  const statusColors = { completed: "#22c55e", active: "#6366f1", future: "#f59e0b" };

  return (
    <div className="max-w-4xl">
      <Link
        href="/projetos"
        className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Voltar para projetos
      </Link>

      <PageHeader title={project.name} accentColor={statusColors[project.status]} />

      {/* Status & dates */}
      <div className="flex flex-wrap items-center gap-4 mb-8">
        <span
          className="px-3 py-1 rounded-full text-xs font-medium border"
          style={{
            backgroundColor: `${statusColors[project.status]}15`,
            borderColor: `${statusColors[project.status]}30`,
            color: statusColors[project.status],
          }}
        >
          {statusLabels[project.status]}
        </span>

        {project.startDate && (
          <span className="flex items-center gap-1.5 text-sm text-text-secondary">
            <Calendar className="w-4 h-4" />
            {formatDate(project.startDate)}
            {project.endDate && ` → ${formatDate(project.endDate)}`}
          </span>
        )}
      </div>

      {/* Description */}
      <div className="glass rounded-2xl p-6 md:p-8 mb-8">
        <p className="text-text-secondary leading-relaxed text-base">
          {project.longDescription || project.description}
        </p>
      </div>

      {/* Technologies */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-text-primary mb-4">Tecnologias</h2>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 rounded-xl glass text-sm font-medium text-text-primary"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Highlights */}
      {project.highlights && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-text-primary mb-4">Destaques</h2>
          <div className="space-y-2">
            {project.highlights.map((h) => (
              <div key={h} className="flex items-center gap-3 text-text-secondary">
                <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="text-sm">{h}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Links */}
      {project.links && project.links.length > 0 && (
        <div className="flex gap-3">
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass glass-hover text-sm font-medium text-text-primary transition-all"
            >
              {link.label === "GitHub" ? <GithubIcon className="w-4 h-4" /> : <ExternalLink className="w-4 h-4" />}
              {link.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
