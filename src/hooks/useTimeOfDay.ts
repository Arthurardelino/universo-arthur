"use client";

import { useState, useEffect } from "react";

export type TimeOfDay = "morning" | "afternoon" | "sunset" | "night";

export function useTimeOfDay(): TimeOfDay {
  const [time, setTime] = useState<TimeOfDay>(() => getTimeOfDay());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeOfDay());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  return time;
}

function getTimeOfDay(): TimeOfDay {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 19) return "sunset";
  return "night";
}

export const skyGradients: Record<TimeOfDay, string[]> = {
  morning: ["#87CEEB", "#B0E0E6", "#FFD700", "#FFA500"],
  afternoon: ["#4A90D9", "#6BB3F0", "#87CEEB", "#F0C040"],
  sunset: ["#1a0533", "#4A154B", "#C84B31", "#FF8C42", "#FFB347"],
  night: ["#0a0a1a", "#0d0d2b", "#12122e", "#1a1a3e"],
};

export const skyColors: Record<TimeOfDay, { from: string; via: string; to: string }> = {
  morning: { from: "#87CEEB", via: "#B0E0E6", to: "#FFD700" },
  afternoon: { from: "#4A90D9", via: "#6BB3F0", to: "#F0C040" },
  sunset: { from: "#1a0533", via: "#C84B31", to: "#FFB347" },
  night: { from: "#0a0a1a", via: "#0d0d2b", to: "#1a1a3e" },
};
