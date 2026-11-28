import { useMemo } from "react";

/** Floating petals + golden particles. Purely decorative. */
export function Petals({ count = 14 }: { count?: number }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: (i * 97) % 100,
        delay: (i * 1.7) % 14,
        duration: 16 + ((i * 5) % 12),
        size: 6 + ((i * 3) % 10),
        drift: ((i % 5) - 2) * 40,
        gold: i % 3 === 0,
      })),
    [count],
  );

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((p, i) => (
        <span
          key={i}
          className="absolute top-0 block rounded-full"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.gold ? p.size : p.size * 1.4,
            background: p.gold
              ? "radial-gradient(circle, var(--gold-light), var(--gold))"
              : "radial-gradient(circle at 30% 30%, color-mix(in oklab, var(--blush) 90%, white), var(--rose))",
            borderRadius: p.gold ? "9999px" : "60% 40% 60% 40%",
            opacity: 0.55,
            filter: p.gold ? "blur(0.2px)" : "blur(0.3px)",
            animation: `petal-fall ${p.duration}s linear ${p.delay}s infinite`,
            ["--drift" as string]: `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

export function Divider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`flex items-center justify-center gap-3 py-6 ${className}`}
    >
      <span className="gold-line w-16 sm:w-28" />
      <span className="text-gold text-lg">❁</span>
      <span className="text-gold text-2xl">✦</span>
      <span className="text-gold text-lg">❁</span>
      <span className="gold-line w-16 sm:w-28" />
    </div>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  className?: string;
}) {
  return (
    <div className={`text-center ${className}`}>
      <h2 className="text-3xl leading-tight font-semibold sm:text-5xl">
        <span className="shimmer-gold">{title}</span>
      </h2>
      {eyebrow ? (
        <p className="text-muted-foreground mt-3 text-sm sm:text-base">{eyebrow}</p>
      ) : null}
      <Divider className="!py-4" />
    </div>
  );
}

export function Multiline({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {text.split("\n").map((line, i) => (
        <span key={i} className="block">
          {line || "\u00A0"}
        </span>
      ))}
    </span>
  );
}
