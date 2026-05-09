import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Balloon, Petals, Sparkles } from "@/components/FloatingDecor";
import { MusicToggle } from "@/components/MusicToggle";
import { memories, type Memory } from "@/data/memories";

export const Route = createFileRoute("/celebrate")({
  component: Celebrate,
  head: () => ({
    meta: [
      { title: "Magical Celebration 🎈" },
      { name: "description", content: "Pop a balloon to reveal a memory 💖" },
    ],
  }),
});

const POSITIONS = [
  { top: "12%", left: "8%" },
  { top: "22%", left: "78%" },
  { top: "38%", left: "20%" },
  { top: "55%", left: "70%" },
  { top: "30%", left: "48%" },
  { top: "65%", left: "12%" },
  { top: "70%", left: "82%" },
];

function Celebrate() {
  const [active, setActive] = useState<Memory | null>(null);
  const [popped, setPopped] = useState<Set<number>>(new Set());

  return (
    <main className="relative min-h-screen overflow-hidden">
      <Petals count={14} />
      <Sparkles count={18} />
      <MusicToggle />

      <div className="relative z-10 px-6 pt-10 pb-6 text-center">
        <h1
          className="text-4xl md:text-6xl glow-text"
          style={{ fontFamily: "Great Vibes, cursive", color: "oklch(0.55 0.2 350)" }}
        >
          Pop a balloon, find a memory
        </h1>
        <p className="mt-3 text-foreground/70 handwritten text-2xl">Tap each balloon to reveal a moment ✨</p>
        <Link to="/gallery" className="inline-block mt-5 underline text-primary font-medium">
          Skip to gallery →
        </Link>
      </div>

      <div className="relative w-full" style={{ height: "75vh", minHeight: 600 }}>
        {memories.map((m, i) => {
          const pos = POSITIONS[i % POSITIONS.length];
          const isPopped = popped.has(i);
          return (
            <button
              key={i}
              onClick={() => {
                setActive(m);
                setPopped((s) => new Set(s).add(i));
              }}
              className="absolute transition-transform hover:scale-110"
              style={{
                top: pos.top,
                left: pos.left,
                animation: `heart-beat ${3 + (i % 3)}s ease-in-out infinite`,
                opacity: isPopped ? 0.4 : 1,
              }}
              aria-label={`Open memory ${i + 1}`}
            >
              <Balloon size={70 + (i % 3) * 10} color={m.color} />
            </button>
          );
        })}
      </div>

      <div className="relative z-10 text-center pb-12">
        <Link to="/letter" className="btn-celebrate inline-block">
          Read my letter to you 💌
        </Link>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-black/30"
          onClick={() => setActive(null)}
          style={{ animation: "fade-up .3s ease-out" }}
        >
          <div
            className="relative max-w-md w-full glass rounded-3xl p-6 text-center"
            onClick={(e) => e.stopPropagation()}
            style={{ animation: "pop-in .5s cubic-bezier(.2,.9,.3,1.4)" }}
          >
            <div
              className="absolute -top-4 -left-4 text-4xl sparkle"
              style={{ animation: "sparkle 1.5s ease-in-out infinite" }}
            >✨</div>
            <div className="absolute -top-4 -right-4 text-4xl">💖</div>
            <div className="polaroid mx-auto" style={{ ["--rot" as never]: "-3deg" }}>
              <img src={active.src} alt="A precious memory" className="w-full h-80 object-cover rounded" />
              <p className="handwritten text-2xl mt-3" style={{ color: "oklch(0.45 0.15 350)" }}>
                {active.quote}
              </p>
            </div>
            <button
              onClick={() => setActive(null)}
              className="mt-6 px-6 py-2 rounded-full bg-primary text-primary-foreground font-medium hover:scale-105 transition-transform"
            >
              Close 💕
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
