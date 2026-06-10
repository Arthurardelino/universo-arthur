"use client";

import { useTimeOfDay } from "@/hooks/useTimeOfDay";

export function AnimatedCar() {
  const timeOfDay = useTimeOfDay();
  const isNight = timeOfDay === "night" || timeOfDay === "sunset";

  return (
    <div className="absolute bottom-[42px] md:bottom-[55px] left-0 right-0 h-[50px] overflow-hidden pointer-events-none">
      <div className="animate-car-drive">
        <svg
          width="120"
          height="50"
          viewBox="0 0 120 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-lg"
        >
          {/* Headlight glow (night only) */}
          {isNight && (
            <>
              <ellipse cx="115" cy="32" rx="40" ry="12" fill="rgba(255,220,100,0.08)" />
              <ellipse cx="110" cy="32" rx="20" ry="6" fill="rgba(255,220,100,0.12)" />
            </>
          )}

          {/* Car body */}
          <path
            d="M15 30 Q15 20 25 20 L45 20 Q50 8 65 8 L80 8 Q90 8 92 20 L105 20 Q110 20 110 25 L110 35 Q110 38 107 38 L15 38 Q12 38 12 35 Z"
            fill="#2563eb"
            stroke="#1d4ed8"
            strokeWidth="0.5"
          />

          {/* Car roof / windows */}
          <path
            d="M50 20 Q53 10 65 10 L78 10 Q88 10 90 20 Z"
            fill="#60a5fa"
            opacity="0.3"
          />
          {/* Window divider */}
          <line x1="70" y1="10" x2="70" y2="20" stroke="#1d4ed8" strokeWidth="0.8" />

          {/* Windshield */}
          <path d="M88 20 Q86 12 78 12 L72 12 L72 20 Z" fill="#93c5fd" opacity="0.4" />
          {/* Rear window */}
          <path d="M52 20 Q54 12 62 12 L68 12 L68 20 Z" fill="#93c5fd" opacity="0.4" />

          {/* Headlights */}
          <rect x="106" y="25" width="4" height="4" rx="1" fill={isNight ? "#ffd700" : "#fef3c7"} />
          {/* Tail lights */}
          <rect x="13" y="25" width="3" height="4" rx="1" fill="#ef4444" />

          {/* Wheels */}
          <circle cx="32" cy="38" r="7" fill="#1a1a2e" stroke="#333" strokeWidth="1.5" />
          <circle cx="32" cy="38" r="3" fill="#555" />
          <circle cx="90" cy="38" r="7" fill="#1a1a2e" stroke="#333" strokeWidth="1.5" />
          <circle cx="90" cy="38" r="3" fill="#555" />

          {/* Hubcap shine */}
          <circle cx="31" cy="37" r="1" fill="#888" />
          <circle cx="89" cy="37" r="1" fill="#888" />

          {/* Door handle */}
          <rect x="62" y="24" width="6" height="1.5" rx="0.75" fill="#1d4ed8" />
        </svg>
      </div>
    </div>
  );
}
