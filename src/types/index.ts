export interface Project {
  slug: string;
  name: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  status: "completed" | "active" | "future";
  links?: { label: string; url: string }[];
  image?: string;
  highlights?: string[];
  startDate?: string;
  endDate?: string;
}

export interface Server {
  id: string;
  name: string;
  status: "online" | "offline" | "maintenance";
  cpu: number;
  ram: number;
  disk: number;
  uptime: number;
  ip?: string;
  os?: string;
  containers: Container[];
  services: Service[];
}

export interface Container {
  name: string;
  status: "running" | "stopped" | "restarting";
  image: string;
  ports?: string;
}

export interface Service {
  name: string;
  status: "healthy" | "degraded" | "down";
  port: number;
  type: string;
}

export interface LogEntry {
  timestamp: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
}

export interface Game {
  id: string;
  name: string;
  coverUrl: string;
  hoursPlayed: number;
  lastPlayed?: string;
  achievements?: { total: number; completed: number };
  favorite: boolean;
}

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  duration: number;
  isPlaying?: boolean;
}

export interface Artist {
  id: string;
  name: string;
  imageUrl: string;
  genres: string[];
}

export interface Playlist {
  id: string;
  name: string;
  coverUrl: string;
  trackCount: number;
  description?: string;
}

export interface Equipment {
  id: string;
  name: string;
  category: "computador" | "celular" | "tablet" | "camera" | "periferico";
  specs: { label: string; value: string }[];
  acquisitionDate: string;
  notes?: string;
  image?: string;
}

export interface Idea {
  id: string;
  name: string;
  description: string;
  status: "planejamento" | "pesquisa" | "desenvolvimento" | "pausado" | "concluido";
  tags?: string[];
  createdAt: string;
}

export interface TimelineItem {
  year: number;
  title: string;
  description: string;
  completed: boolean;
  icon?: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  description: string;
  color: string;
}

export interface ContactLink {
  platform: string;
  url: string;
  icon: string;
  label: string;
}
