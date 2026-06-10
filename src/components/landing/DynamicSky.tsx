"use client";

import { useTimeOfDay, type TimeOfDay } from "@/hooks/useTimeOfDay";
import { useMemo } from "react";

const skyConfig: Record<TimeOfDay, { gradient: string; stars: boolean; sunMoon: "sun" | "moon" | "sunset" }> = {
  morning: {
    gradient: "linear-gradient(180deg, #87CEEB 0%, #B0E0E6 40%, #E8D5A3 70%, #FFD89B 100%)",
    stars: false,
    sunMoon: "sun",
  },
  afternoon: {
    gradient: "linear-gradient(180deg, #4A90D9 0%, #6BB3F0 40%, #87CEEB 70%, #C8E6FF 100%)",
    stars: false,
    sunMoon: "sun",
  },
  sunset: {
    gradient: "linear-gradient(180deg, #1a0533 0%, #4A154B 25%, #C84B31 50%, #FF8C42 75%, #FFB347 100%)",
    stars: false,
    sunMoon: "sunset",
  },
  night: {
    gradient: "linear-gradient(180deg, #0a0a1a 0%, #0d0d2b 30%, #12122e 60%, #1a1a3e 100%)",
    stars: true,
    sunMoon: "moon",
  },
};

function Stars() {
  const stars = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 60}%`,
        size: Math.random() * 2.5 + 0.5,
        delay: `${Math.random() * 5}s`,
        duration: `${Math.random() * 3 + 2}s`,
      })),
    []
  );

  return (
    <>
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}
    </>
  );
}

function CelestialBody({ type }: { type: "sun" | "moon" | "sunset" }) {
  if (type === "moon") {
    return (
      <div className="absolute top-[12%] right-[15%]">
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gray-200 relative shadow-[0_0_40px_rgba(255,255,255,0.2)]">
          <div className="absolute top-2 left-3 w-4 h-4 rounded-full bg-gray-300/50" />
          <div className="absolute bottom-3 right-2 w-3 h-3 rounded-full bg-gray-300/40" />
          <div className="absolute top-5 right-5 w-2 h-2 rounded-full bg-gray-300/30" />
        </div>
      </div>
    );
  }

  if (type === "sunset") {
    return (
      <div className="absolute bottom-[35%] left-1/2 -translate-x-1/2">
        <div className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-gradient-to-b from-yellow-300 to-orange-500 shadow-[0_0_80px_rgba(255,140,0,0.5)]" />
      </div>
    );
  }

  return (
    <div className="absolute top-[15%] right-[20%]">
      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-yellow-200 to-yellow-400 shadow-[0_0_60px_rgba(255,220,100,0.4)]" />
    </div>
  );
}

export function DynamicSky() {
  const timeOfDay = useTimeOfDay();
  const config = skyConfig[timeOfDay];

  return (
    <div
      className="absolute inset-0 transition-all duration-[3000ms] ease-in-out"
      style={{ background: config.gradient }}
    >
      {config.stars && <Stars />}
      <CelestialBody type={config.sunMoon} />

      {/* Clouds for morning/afternoon */}
      {(timeOfDay === "morning" || timeOfDay === "afternoon") && (
        <>
          <div
            className="absolute top-[20%] opacity-20"
            style={{
              animation: "car-drive 60s linear infinite",
              animationDelay: "-15s",
            }}
          >
            <svg width="120" height="40" viewBox="0 0 120 40" fill="white">
              <ellipse cx="60" cy="25" rx="50" ry="15" />
              <ellipse cx="35" cy="18" rx="25" ry="12" />
              <ellipse cx="80" cy="20" rx="20" ry="10" />
            </svg>
          </div>
          <div
            className="absolute top-[30%] opacity-15"
            style={{
              animation: "car-drive 80s linear infinite",
              animationDelay: "-40s",
            }}
          >
            <svg width="80" height="30" viewBox="0 0 80 30" fill="white">
              <ellipse cx="40" cy="18" rx="35" ry="12" />
              <ellipse cx="22" cy="12" rx="18" ry="8" />
            </svg>
          </div>
        </>
      )}

      {/* Subtle gradient overlay at bottom for road blending */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#2a2a35] to-transparent" />
    </div>
  );
}
