import { useEffect, useRef, useState } from "react";

const SRC = "https://cdn.pixabay.com/audio/2022/10/30/audio_347d0a4747.mp3";

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    let a = (window as any).__momMusic as HTMLAudioElement | undefined;
    if (!a) {
      a = new Audio(SRC);
      a.loop = true;
      a.volume = 0.35;
      (window as any).__momMusic = a;
    }
    audioRef.current = a;
    setPlaying(!a.paused);

    // Try autoplay
    a.play().then(() => setPlaying(true)).catch(() => {
      // Browser blocked it — start on first user interaction
      const start = () => {
        a!.play().then(() => setPlaying(true)).catch(() => {});
        window.removeEventListener("pointerdown", start);
        window.removeEventListener("keydown", start);
      };
      window.addEventListener("pointerdown", start, { once: true });
      window.addEventListener("keydown", start, { once: true });
    });
  }, []);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => {});
    else { a.pause(); setPlaying(false); }
  };

  return (
    <button
      onClick={toggle}
      className="fixed top-4 right-4 z-50 glass rounded-full px-4 py-2 text-sm font-medium hover:scale-105 transition-transform"
      aria-label="Toggle music"
    >
      {playing ? "🔊 Music on" : "🎵 Play music"}
    </button>
  );
}
