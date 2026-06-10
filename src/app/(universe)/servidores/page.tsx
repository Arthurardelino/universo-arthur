"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { servers, mockLogs } from "@/data/servers";
import { PageHeader } from "@/components/shared/PageHeader";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";
import { formatUptime } from "@/utils/formatters";
import { Activity, Cpu, HardDrive, Clock, Container, Layers } from "lucide-react";
import type { LogEntry } from "@/types";

function ServerCard({ server }: { server: (typeof servers)[0] }) {
  const cpu = useAnimatedCounter(server.cpu);
  const ram = useAnimatedCounter(server.ram);

  const statusVariant = server.status === "online" ? "success" : server.status === "maintenance" ? "warning" : "error";

  return (
    <div className="glass rounded-2xl p-6 relative overflow-hidden">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">{server.name}</h3>
          <p className="text-xs text-text-muted mt-0.5">{server.os}</p>
        </div>
        <StatusBadge
          status={server.status === "online" ? "Online" : server.status === "maintenance" ? "Manutenção" : "Offline"}
          variant={statusVariant}
        />
      </div>

      {server.status === "online" && (
        <>
          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="bg-surface-alt rounded-xl p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Cpu className="w-3.5 h-3.5 text-info" />
                <span className="text-xs text-text-muted">CPU</span>
              </div>
              <p className="text-lg font-bold text-text-primary">{cpu}%</p>
              <div className="mt-1.5 h-1 rounded-full bg-border overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-info"
                  initial={{ width: 0 }}
                  animate={{ width: `${server.cpu}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </div>
            </div>
            <div className="bg-surface-alt rounded-xl p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Activity className="w-3.5 h-3.5 text-accent" />
                <span className="text-xs text-text-muted">RAM</span>
              </div>
              <p className="text-lg font-bold text-text-primary">{ram}%</p>
              <div className="mt-1.5 h-1 rounded-full bg-border overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-accent"
                  initial={{ width: 0 }}
                  animate={{ width: `${server.ram}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </div>
            </div>
            <div className="bg-surface-alt rounded-xl p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <HardDrive className="w-3.5 h-3.5 text-warning" />
                <span className="text-xs text-text-muted">Disco</span>
              </div>
              <p className="text-lg font-bold text-text-primary">{server.disk}%</p>
              <div className="mt-1.5 h-1 rounded-full bg-border overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-warning"
                  initial={{ width: 0 }}
                  animate={{ width: `${server.disk}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>

          {/* Uptime */}
          <div className="flex items-center gap-2 text-xs text-text-muted mb-4">
            <Clock className="w-3.5 h-3.5" />
            <span>Uptime: {formatUptime(server.uptime)}</span>
          </div>

          {/* Containers */}
          {server.containers.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-text-secondary mb-2">
                <Container className="w-3.5 h-3.5" />
                Containers ({server.containers.length})
              </div>
              <div className="space-y-1.5">
                {server.containers.map((c) => (
                  <div key={c.name} className="flex items-center justify-between text-xs bg-surface-alt rounded-lg px-3 py-2">
                    <span className="text-text-primary font-medium">{c.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-text-muted">{c.ports}</span>
                      <span className={`w-1.5 h-1.5 rounded-full ${c.status === "running" ? "bg-success" : "bg-error"}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {server.status === "maintenance" && (
        <p className="text-text-muted text-sm italic">Servidor em manutenção programada.</p>
      )}
    </div>
  );
}

function LogConsole() {
  const [logs, setLogs] = useState<LogEntry[]>(mockLogs);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Simulate new logs appearing
  useEffect(() => {
    const messages = [
      "Health check executado com sucesso",
      "Novo commit detectado no repositório",
      "Cache limpo automaticamente",
      "Conexões ativas: 23",
      "Latência média: 12ms",
    ];

    const interval = setInterval(() => {
      const now = new Date();
      const time = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}:${now.getSeconds().toString().padStart(2, "0")}`;
      const newLog: LogEntry = {
        timestamp: time,
        message: messages[Math.floor(Math.random() * messages.length)],
        type: (["info", "success"] as const)[Math.floor(Math.random() * 2)],
      };
      setLogs((prev) => [...prev.slice(-19), newLog]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [logs]);

  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="px-5 py-3 border-b border-border flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-error" />
          <div className="w-2.5 h-2.5 rounded-full bg-warning" />
          <div className="w-2.5 h-2.5 rounded-full bg-success" />
        </div>
        <span className="text-xs font-medium text-text-secondary ml-2">Live Logs</span>
        <span className="ml-auto flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
          <span className="text-xs text-success">Conectado</span>
        </span>
      </div>
      <div ref={scrollRef} className="log-console p-4 h-[300px] overflow-y-auto bg-[#0a0a12]">
        {logs.map((log, i) => (
          <div key={i} className="py-0.5 font-mono">
            <span className="log-time">[{log.timestamp}]</span>{" "}
            <span className={`log-${log.type}`}>{log.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ServidoresPage() {
  const onlineCount = servers.filter((s) => s.status === "online").length;

  return (
    <div>
      <PageHeader
        title="Servidores"
        description={`${onlineCount} de ${servers.length} servidores operacionais`}
        accentColor="#22c55e"
      />

      {/* Server cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
        {servers.map((server, index) => (
          <AnimatedSection key={server.id} delay={index * 0.08}>
            <ServerCard server={server} />
          </AnimatedSection>
        ))}
      </div>

      {/* Live Logs */}
      <AnimatedSection delay={0.3}>
        <h2 className="text-xl font-bold font-[family-name:var(--font-display)] text-text-primary mb-4 flex items-center gap-2">
          <Layers className="w-5 h-5 text-success" />
          Logs em Tempo Real
        </h2>
        <LogConsole />
      </AnimatedSection>
    </div>
  );
}
