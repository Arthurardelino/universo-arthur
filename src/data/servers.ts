import type { Server, LogEntry } from "@/types";

export const servers: Server[] = [
  {
    id: "srv-01",
    name: "Production Server",
    status: "online",
    cpu: 34,
    ram: 62,
    disk: 45,
    uptime: 2592000,
    os: "Ubuntu 24.04 LTS",
    containers: [
      { name: "nginx-proxy", status: "running", image: "nginx:alpine", ports: "80, 443" },
      { name: "api-gateway", status: "running", image: "node:20-alpine", ports: "3000" },
      { name: "postgres-db", status: "running", image: "postgres:16", ports: "5432" },
      { name: "redis-cache", status: "running", image: "redis:7-alpine", ports: "6379" },
    ],
    services: [
      { name: "API Gateway", status: "healthy", port: 3000, type: "REST API" },
      { name: "PostgreSQL", status: "healthy", port: 5432, type: "Database" },
      { name: "Redis", status: "healthy", port: 6379, type: "Cache" },
      { name: "Nginx", status: "healthy", port: 80, type: "Proxy" },
    ],
  }
];

export const mockLogs: LogEntry[] = [
  { timestamp: "20:15:32", message: "API Gateway iniciada com sucesso", type: "success" },
  { timestamp: "20:18:45", message: "Backup diário concluído — 2.4GB sincronizados", type: "success" },
  { timestamp: "20:22:10", message: "Novo deploy realizado: universo-arthur@v1.2.0", type: "info" },
  { timestamp: "20:25:03", message: "Certificado SSL renovado automaticamente", type: "info" },
  { timestamp: "20:28:17", message: "Pico de CPU detectado no srv-01 (78%)", type: "warning" },
  { timestamp: "20:30:42", message: "CPU normalizada — pico resolvido", type: "success" },
  { timestamp: "20:35:58", message: "Container redis-cache reiniciado", type: "warning" },
  { timestamp: "20:38:11", message: "Health check: todos os serviços operacionais", type: "success" },
  { timestamp: "20:42:29", message: "Game Server em manutenção programada", type: "info" },
  { timestamp: "20:45:00", message: "Snapshot do banco de dados criado", type: "success" },
];
