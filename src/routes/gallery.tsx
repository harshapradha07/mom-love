import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Petals, Sparkles } from "@/components/FloatingDecor";
import { MusicToggle } from "@/components/MusicToggle";
import { memories } from "@/data/memories";

export const Route = createFileRoute("/gallery")({
  component: Gallery,
  head: () => ({
    meta: [
      { title: "Memory Gallery 📸" },
      { name: "description", content: "A scrapbook of love and beautiful moments." },
    ],
  }),
});

function Gallery() {
  const [idx, setIdx] = useState(0);
  const next = () => setIdx((i) => (i + 1) % memories.length);
  const prev = () => setIdx((i) => (i - 1 + memories.length) % memories.length);
  const m = memories[idx];

  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-12">
      <Petals count={12} />
      <Sparkles count={14} />
      <MusicToggle />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <h1
          className="text-5xl md:text-7xl glow-text mb-2"
          style={{ fontFamily: "Great Vibes, cursive", color: "oklch(0.55 0.2 350)" }}
        >
          Our Memory Scrapbook
        </h1>
        <p className="handwritten text-2xl text-foreground/70 mb-10">
          🎀 A little book of moments I hold close to my heart 🌹
        </p>

        {/* Featured carousel */}
        <div className="glass rounded-3xl p-6 md:p-10 mb-12">
          <div className="flex items-center justify-center gap-4 md:gap-6">
            <button
              onClick={prev}
              className="text-3xl md:text-4xl hover:scale-110 transition-transform"
              aria-label="Previous"
            >‹</button>
            <div
              key={idx}
              className="polaroid max-w-sm md:max-w-md"
              style={{ ["--rot" as never]: "-2deg", animation: "pop-in .5s ease-out" }}
            >
              <img src={m.src} alt="memory" className="w-full h-[420px] object-cover rounded" />
              <p className="handwritten text-2xl mt-3" style={{ color: "oklch(0.45 0.15 350)" }}>
                {m.quote}
              </p>
            </div>
            <button
              onClick={next}
              className="text-3xl md:text-4xl hover:scale-110 transition-transform"
              aria-label="Next"
            >›</button>
          </div>
          <div className="flex justify-center gap-2 mt-6">
            {memories.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className="w-2.5 h-2.5 rounded-full transition-all"
                style={{
                  background: i === idx ? "oklch(0.7 0.2 350)" : "oklch(0.85 0.05 340)",
                  transform: i === idx ? "scale(1.3)" : "scale(1)",
                }}
                aria-label={`Go to ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Scrapbook grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {memories.map((mem, i) => (
            <div
              key={i}
              className="polaroid"
              style={{ ["--rot" as never]: `${(i % 2 === 0 ? -1 : 1) * (2 + (i % 3))}deg` }}
            >
              <img src={mem.src} alt="memory" className="w-full h-64 object-cover rounded" />
              <p className="handwritten text-xl mt-2" style={{ color: "oklch(0.45 0.15 350)" }}>
                {mem.quote}
              </p>
            </div>
          ))}
        </div>

        <Link to="/letter" className="btn-celebrate inline-block">
          A letter for you 💌
        </Link>
      </div>
    </main>
  );
}
