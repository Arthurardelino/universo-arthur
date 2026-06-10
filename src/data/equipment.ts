import type { Equipment } from "@/types";

export const equipment: Equipment[] = [
  {
    id: "e1",
    name: "PC Principal — Workstation",
    category: "computador",
    specs: [
      { label: "Processador", value: "AMD Ryzen 7 5800X" },
      { label: "GPU", value: "NVIDIA RTX 3070 Ti" },
      { label: "RAM", value: "32GB DDR4 3600MHz" },
      { label: "Armazenamento", value: "1TB NVMe + 2TB HDD" },
      { label: "SO", value: "Windows 11 Pro" },
    ],
    acquisitionDate: "2022-03",
    notes: "Máquina principal para desenvolvimento e gaming.",
  },
  {
    id: "e2",
    name: "MacBook Pro 14\"",
    category: "computador",
    specs: [
      { label: "Chip", value: "Apple M3 Pro" },
      { label: "RAM", value: "18GB Unificada" },
      { label: "Armazenamento", value: "512GB SSD" },
      { label: "Tela", value: "14.2\" Liquid Retina XDR" },
    ],
    acquisitionDate: "2024-01",
    notes: "Usado para desenvolvimento mobile e quando estou fora.",
  },
  {
    id: "e3",
    name: "iPhone 15 Pro",
    category: "celular",
    specs: [
      { label: "Chip", value: "A17 Pro" },
      { label: "Armazenamento", value: "256GB" },
      { label: "Cor", value: "Titânio Natural" },
      { label: "Câmera", value: "48MP + 12MP + 12MP" },
    ],
    acquisitionDate: "2024-02",
  },
  {
    id: "e4",
    name: "iPad Air M2",
    category: "tablet",
    specs: [
      { label: "Chip", value: "Apple M2" },
      { label: "Armazenamento", value: "256GB" },
      { label: "Tela", value: "11\" Liquid Retina" },
    ],
    acquisitionDate: "2024-06",
    notes: "Anotações, leitura e design rápido.",
  },
  {
    id: "e5",
    name: "Monitor LG UltraWide 34\"",
    category: "periferico",
    specs: [
      { label: "Resolução", value: "3440x1440 WQHD" },
      { label: "Painel", value: "IPS, 160Hz" },
      { label: "HDR", value: "HDR10" },
    ],
    acquisitionDate: "2023-08",
  },
  {
    id: "e6",
    name: "Teclado Keychron K8 Pro",
    category: "periferico",
    specs: [
      { label: "Layout", value: "TKL (87 keys)" },
      { label: "Switches", value: "Gateron G Pro Brown" },
      { label: "Conexão", value: "Bluetooth 5.1 + USB-C" },
    ],
    acquisitionDate: "2023-05",
  },
  {
    id: "e7",
    name: "Mouse Logitech MX Master 3S",
    category: "periferico",
    specs: [
      { label: "Sensor", value: "8000 DPI" },
      { label: "Conexão", value: "Bluetooth + USB Receiver" },
      { label: "Bateria", value: "Até 70 dias" },
    ],
    acquisitionDate: "2023-05",
  },
  {
    id: "e8",
    name: "Sony A6400",
    category: "camera",
    specs: [
      { label: "Sensor", value: "APS-C 24.2MP" },
      { label: "Vídeo", value: "4K 30fps" },
      { label: "AF", value: "425 pontos PDAF" },
      { label: "Lente", value: "Sony 18-135mm f/3.5-5.6" },
    ],
    acquisitionDate: "2024-04",
    notes: "Para vídeos de projetos e conteúdo.",
  },
];

export const equipmentCategories = [
  { key: "all", label: "Todos" },
  { key: "computador", label: "Computadores" },
  { key: "celular", label: "Celulares" },
  { key: "tablet", label: "Tablets" },
  { key: "camera", label: "Câmeras" },
  { key: "periferico", label: "Periféricos" },
];
