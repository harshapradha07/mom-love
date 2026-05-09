import { createFileRoute, Link } from "@tanstack/react-router";
import { Balloons, Petals, Sparkles } from "@/components/FloatingDecor";
import { MusicToggle } from "@/components/MusicToggle";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "🌸 Happy Mother's Day Mom 🌸" },
      { name: "description", content: "A magical celebration for the most beautiful woman in my life ❤️" },
    ],
  }),
});

function Landing() {
  return (
    <main className="relative min-h-screen overflow-hidden flex items-center justify-center px-6 py-12">
      <Balloons count={12} />
      <Petals count={20} />
      <Sparkles count={24} />
      <MusicToggle />

      <div className="relative z-10 text-center max-w-3xl">
        <div className="glass rounded-[2.5rem] px-8 py-14 md:px-16 md:py-20" style={{ animation: "fade-up 1s ease-out" }}>
          <p className="text-5xl mb-4">🌸 ✨ 💖 ✨ 🌸</p>
          <h1
            className="glow-text font-[var(--font-script)] text-5xl md:text-7xl lg:text-8xl leading-tight mb-6"
            style={{ fontFamily: "Great Vibes, cursive", color: "oklch(0.55 0.2 350)" }}
          >
            Happy Mother's Day Mom
          </h1>
          <p
            className="text-xl md:text-3xl mb-2 text-foreground/80"
            style={{ fontFamily: "Playfair Display, serif", fontStyle: "italic" }}
          >
            To the most beautiful woman in my life ❤️
          </p>
          <p className="text-base md:text-lg text-muted-foreground mb-10 mt-4 handwritten" style={{ fontSize: "1.5rem" }}>
            A little surprise made just for you, with all my love.
          </p>

          <Link to="/celebrate" className="btn-celebrate inline-block">
            Click to Celebrate 🎉
          </Link>

          <div className="mt-8 flex justify-center gap-3 text-2xl">
            <span style={{ animation: "heart-beat 1.4s ease-in-out infinite" }}>💖</span>
            <span style={{ animation: "heart-beat 1.4s ease-in-out infinite .2s" }}>🌸</span>
            <span style={{ animation: "heart-beat 1.4s ease-in-out infinite .4s" }}>👑</span>
            <span style={{ animation: "heart-beat 1.4s ease-in-out infinite .6s" }}>✨</span>
            <span style={{ animation: "heart-beat 1.4s ease-in-out infinite .8s" }}>💝</span>
          </div>
        </div>
      </div>
    </main>
  );
}
