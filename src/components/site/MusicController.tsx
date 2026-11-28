import { useEffect, useRef, useState } from "react";
import { Music, Pause } from "lucide-react";
import { useLang } from "@/lib/i18n";
import lullaby from "@/assets/lullaby.mp3.asset.json";

/**
 * Soft background melody (trimmed to a gentle 75s loop). Never autoplays —
 * the visitor must press play.
 */
export function MusicController() {
  const { t } = useLang();
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(lullaby.url);
    audio.loop = true;
    audio.volume = 0.45;
    audio.preload = "none";
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      void audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label={t("music")}
      className="fixed right-4 bottom-4 z-60 rounded-full p-3 transition-transform duration-300 hover:scale-110"
      style={{ background: "var(--gradient-gold)", boxShadow: "var(--shadow-lift)" }}
    >
      {playing ? (
        <Pause className="h-4 w-4" style={{ color: "oklch(0.28 0.05 30)" }} />
      ) : (
        <Music className="h-4 w-4" style={{ color: "oklch(0.28 0.05 30)" }} />
      )}
    </button>
  );
}
