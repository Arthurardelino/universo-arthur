"use client";

export function Road() {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-[120px] md:h-[150px]">
      {/* Grass / terrain strip */}
      <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-[#2a3a25] to-[#3a3a3a]" />

      {/* Road surface */}
      <div className="absolute top-4 left-0 right-0 bottom-0 bg-[#2a2a2e]">
        {/* Road texture */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[length:20px_20px]" />

        {/* Center dashed line */}
        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-[3px] overflow-hidden">
          <div
            className="h-full w-[200%] animate-road-lines"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, #FFD700 0px, #FFD700 40px, transparent 40px, transparent 80px)",
            }}
          />
        </div>

        {/* Top road edge */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/20" />

        {/* Bottom road edge */}
        <div className="absolute bottom-8 left-0 right-0 h-[2px] bg-white/20" />

        {/* Sidewalk */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-[#404045]">
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-white/10" />
        </div>
      </div>
    </div>
  );
}
