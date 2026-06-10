import type { Server, LogEntry } from "@/types";
import { servers, mockLogs } from "@/data/servers";

// TODO: Integrar com API própria de monitoramento
// TODO: Integrar WebSocket para logs em tempo real
// Endpoint sugerido: wss://api.arthurdelino.dev/ws/logs

export async function getServers(): Promise<Server[]> {
  return servers;
}

export async function getServerLogs(): Promise<LogEntry[]> {
  return mockLogs;
}

export async function getServerById(id: string): Promise<Server | undefined> {
  return servers.find((s) => s.id === id);
}

// WebSocket stub for future real-time integration
export function connectToLogStream(
  _onMessage: (log: LogEntry) => void,
  _onError?: (error: Error) => void
): () => void {
  // TODO: Implement WebSocket connection
  // const ws = new WebSocket('wss://api.arthurdelino.dev/ws/logs');
  // ws.onmessage = (event) => onMessage(JSON.parse(event.data));
  // ws.onerror = (event) => onError?.(new Error('WebSocket error'));
  // return () => ws.close();
  return () => {};
}
