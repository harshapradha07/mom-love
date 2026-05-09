import { useMemo } from "react";

const COLORS = ["#ff7eb3", "#c9a7ff", "#ffd6e0", "#ffe9a8", "#a7d8ff", "#ffb4d6"];

export function Balloons({ count = 14 }: { count?: number }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 10 + Math.random() * 10,
        color: COLORS[i % COLORS.length],
        drift: (Math.random() - 0.5) * 200,
        size: 36 + Math.random() * 32,
      })),
    [count]
  );
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {items.map((b) => (
        <div
          key={b.id}
          className="absolute"
          style={{
            left: `${b.left}%`,
            bottom: "-100px",
            animation: `float-up ${b.duration}s ease-in ${b.delay}s infinite`,
            ["--drift" as never]: `${b.drift}px`,
          }}
        >
          <Balloon size={b.size} color={b.color} />
        </div>
      ))}
    </div>
  );
}

export function Balloon({ size = 60, color = "#ff7eb3" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size * 1.4} viewBox="0 0 60 84" className="balloon-bob">
      <defs>
        <radialGradient id={`g-${color}`} cx="35%" cy="30%">
          <stop offset="0%" stopColor="white" stopOpacity="0.7" />
          <stop offset="60%" stopColor={color} />
          <stop offset="100%" stopColor={color} stopOpacity="0.85" />
        </radialGradient>
      </defs>
      <ellipse cx="30" cy="32" rx="24" ry="30" fill={`url(#g-${color})`} />
      <path d="M30 62 L27 68 L33 68 Z" fill={color} opacity="0.8" />
      <path d="M30 68 Q26 76 30 84 Q34 76 30 68" stroke={color} strokeWidth="1" fill="none" opacity="0.6" />
    </svg>
  );
}

export function Petals({ count = 18 }: { count?: number }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 10,
        duration: 8 + Math.random() * 8,
        drift: (Math.random() - 0.5) * 300,
        emoji: ["🌸", "💖", "✨", "🌷", "🌹", "💫"][i % 6],
        size: 14 + Math.random() * 18,
      })),
    [count]
  );
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {items.map((p) => (
        <div
          key={p.id}
          className="absolute top-0"
          style={{
            left: `${p.left}%`,
            fontSize: `${p.size}px`,
            animation: `petal-fall ${p.duration}s linear ${p.delay}s infinite`,
            ["--drift" as never]: `${p.drift}px`,
          }}
        >
          {p.emoji}
        </div>
      ))}
    </div>
  );
}

export function Sparkles({ count = 20 }: { count?: number }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        delay: Math.random() * 3,
        size: 6 + Math.random() * 10,
      })),
    [count]
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      {items.map((s) => (
        <div
          key={s.id}
          className="absolute sparkle"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            background: "radial-gradient(circle, #fff 0%, #ffd6e0 50%, transparent 70%)",
            borderRadius: "50%",
          }}
        />
      ))}
    </div>
  );
}
