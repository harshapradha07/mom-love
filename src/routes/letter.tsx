import { createFileRoute, Link } from "@tanstack/react-router";
import { Petals, Sparkles } from "@/components/FloatingDecor";
import { MusicToggle } from "@/components/MusicToggle";

export const Route = createFileRoute("/letter")({
  component: Letter,
  head: () => ({
    meta: [
      { title: "A Letter for Mom 💌" },
      { name: "description", content: "A handwritten letter, from my heart to yours." },
    ],
  }),
});

function Letter() {
  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-16">
      <Petals count={10} />
      <Sparkles count={20} />
      <MusicToggle />

      <div className="relative z-10 max-w-3xl mx-auto">
        <div
          className="glass rounded-[2rem] p-8 md:p-14 relative"
          style={{
            background: "linear-gradient(135deg, oklch(1 0 0 / 0.85), oklch(0.97 0.05 60 / 0.85))",
            boxShadow: "var(--shadow-glow), var(--shadow-card)",
            animation: "fade-up 1s ease-out",
          }}
        >
          <div className="absolute -top-5 -left-5 text-5xl">🌹</div>
          <div className="absolute -top-5 -right-5 text-5xl">🌷</div>
          <div className="absolute -bottom-5 -left-5 text-4xl">✨</div>
          <div className="absolute -bottom-5 -right-5 text-4xl">💖</div>

          <h1
            className="text-center text-5xl md:text-6xl mb-8 glow-text"
            style={{ fontFamily: "Great Vibes, cursive", color: "oklch(0.55 0.2 350)" }}
          >
            Dear Mom,
          </h1>
          <div
            className="handwritten leading-relaxed text-foreground/85"
            style={{ fontSize: "1.6rem", lineHeight: 1.7 }}
          >
            <p className="mb-5">
              You are the reason I smile, the reason I believe in love, and the strongest blessing in my life.
            </p>
            <p className="mb-5">
              Thank you for every sacrifice, every hug, every prayer, and every moment you made beautiful for me.
            </p>
            <p className="mb-5">
              No words can ever truly express how much I love you. You are my heart, my hero, and my forever home.
            </p>
            <p className="mb-8 text-center text-3xl" style={{ color: "oklch(0.55 0.2 350)" }}>
              Happy Mother's Day, Mom ❤️
            </p>
            <p className="text-right" style={{ fontSize: "1.8rem" }}>
              Your loving child, forever.
            </p>
          </div>
        </div>

        <div className="mt-10 text-center flex flex-wrap gap-3 justify-center">
          <Link to="/" className="px-6 py-2 rounded-full glass font-medium hover:scale-105 transition-transform">
            ← Home
          </Link>
          <Link to="/gallery" className="px-6 py-2 rounded-full glass font-medium hover:scale-105 transition-transform">
            Gallery
          </Link>
          <Link to="/celebrate" className="px-6 py-2 rounded-full glass font-medium hover:scale-105 transition-transform">
            Balloons
          </Link>
        </div>

        <footer className="text-center mt-12 text-foreground/70 handwritten" style={{ fontSize: "1.4rem" }}>
          Made with endless love for Mom ❤️
        </footer>
      </div>
    </main>
  );
}
