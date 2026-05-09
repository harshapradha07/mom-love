import { useEffect, useRef, useState } from "react";

const SRC = "https://cdn.pixabay.com/audio/2022/10/30/audio_347d0a4747.mp3";

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const a = new Audio(SRC);
    a.loop = true;
    a.volume = 0.4;
    audioRef.current = a;
    return () => { a.pause(); };
  }, []);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) { a.pause(); setPlaying(false); }
    else { a.play().then(() => setPlaying(true)).catch(() => {}); }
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
