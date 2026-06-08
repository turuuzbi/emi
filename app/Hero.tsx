"use client";

import { useEffect, useState } from "react";
import { HER, HIM } from "./content";
import { useLanguage } from "./i18n";

/* Deterministic pseudo-random so server & client render identically
 * (no hydration mismatch, no Math.random in render). */
function rng(seed: number) {
  let t = seed + 0x6d2b79f5;
  return () => {
    t += 0x6d2b79f5;
    let x = Math.imul(t ^ (t >>> 15), 1 | t);
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

/* Her drifting orbs — kept to the left / her side. */
const ORBS = (() => {
  const r = rng(7);
  return Array.from({ length: 16 }, () => {
    const size = 6 + r() * 26;
    return {
      left: r() * 46, // 0 – 46% (her side)
      top: 55 + r() * 45, // start lower half, float up
      size,
      duration: 14 + r() * 16,
      delay: -r() * 30,
    };
  });
})();

/* His twinkling stars — kept to the right / his side. */
const STARS = (() => {
  const r = rng(42);
  return Array.from({ length: 70 }, () => {
    const size = 1 + r() * 2.4;
    return {
      left: 52 + r() * 48, // 52 – 100% (his side)
      top: r() * 100,
      size,
      duration: 2.5 + r() * 4.5,
      delay: -r() * 6,
    };
  });
})();

/* A few larger sparkle crosses for his side. */
const SPARKLES = (() => {
  const r = rng(99);
  return Array.from({ length: 7 }, () => ({
    left: 56 + r() * 42,
    top: 8 + r() * 84,
    size: 10 + r() * 16,
    duration: 3 + r() * 4,
    delay: -r() * 5,
  }));
})();

/* Faint XO watermarks scattered on his side. */
const XO_MARKS = [
  { left: 62, top: 16, size: 120, rotate: -8 },
  { left: 82, top: 40, size: 84, rotate: 6 },
  { left: 70, top: 70, size: 150, rotate: -4 },
  { left: 90, top: 82, size: 70, rotate: 10 },
  { left: 55, top: 88, size: 64, rotate: -12 },
];

export default function Hero() {
  const { lang } = useLanguage();
  const words = lang === "en" ? { you: "you", i: "i" } : { you: "чи", i: "би" };
  const hint =
    lang === "en" ? "our story continues" : "бидний түүх үргэлжилнэ";

  // subtle cursor parallax: offset from screen center, -1 .. 1
  const [p, setP] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setP({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      className="relative h-dvh w-full overflow-hidden"
      style={{
        background:
          "linear-gradient(115deg, #33ff99 0%, #2bffc0 16%, #33ffff 29%, #18cfcb 40%, #0a7a7e 50%, #064a51 58%, #04242c 67%, #010d11 78%, #000000 90%)",
      }}
    >
      {/* ---------------- HER SIDE ---------------- */}
      <div
        className="absolute inset-0"
        style={{ transform: `translate3d(${p.x * -10}px, ${p.y * -10}px, 0)` }}
      >
        {/* soft blooms */}
        <div
          className="bloom"
          style={{
            left: "-6%",
            top: "8%",
            width: 360,
            height: 360,
            background:
              "radial-gradient(circle, rgba(51,255,153,0.55), rgba(51,255,255,0) 70%)",
          }}
        />
        <div
          className="bloom"
          style={{
            left: "18%",
            top: "48%",
            width: 300,
            height: 300,
            background:
              "radial-gradient(circle, rgba(51,255,255,0.45), rgba(51,255,255,0) 70%)",
            animationDelay: "-3s",
          }}
        />

        {/* drifting light orbs */}
        {ORBS.map((o, i) => (
          <span
            key={i}
            className="orb"
            style={{
              left: `${o.left}%`,
              top: `${o.top}%`,
              width: o.size,
              height: o.size,
              animationDuration: `${o.duration}s`,
              animationDelay: `${o.delay}s`,
            }}
          />
        ))}
      </div>

      {/* ---------------- HIS SIDE ---------------- */}
      <div
        className="absolute inset-0"
        style={{ transform: `translate3d(${p.x * 10}px, ${p.y * 10}px, 0)` }}
      >
        {/* faint XO monograms */}
        {XO_MARKS.map((m, i) => (
          <span
            key={i}
            className="xo-mark"
            style={{
              left: `${m.left}%`,
              top: `${m.top}%`,
              fontSize: m.size,
              transform: `rotate(${m.rotate}deg)`,
            }}
          >
            XO
          </span>
        ))}

        {/* twinkling stars */}
        {STARS.map((s, i) => (
          <span
            key={i}
            className="star"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              boxShadow: `0 0 ${s.size * 2}px rgba(255,255,255,0.8)`,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}

        {/* sparkle crosses */}
        {SPARKLES.map((s, i) => (
          <svg
            key={i}
            className="star-cross"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
            }}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 0c.6 5.4 2.6 9.4 12 12-9.4 2.6-11.4 6.6-12 12-.6-5.4-2.6-9.4-12-12 9.4-2.6 11.4-6.6 12-12z" />
          </svg>
        ))}
      </div>

      {/* ---------------- THE SEAM ---------------- */}
      {/* luminous diagonal line where the two worlds meet */}
      <div
        className="seam pointer-events-none absolute inset-y-[-20%] left-1/2 w-px"
        style={{
          transform: `translateX(${p.x * 6}px) rotate(7deg)`,
          background:
            "linear-gradient(to bottom, transparent, rgba(51,255,255,0.9), rgba(51,255,153,0.7), transparent)",
          boxShadow: "0 0 24px 6px rgba(51,255,255,0.45)",
        }}
      />
      {/* soft glow halo on the seam */}
      <div
        className="seam pointer-events-none absolute inset-y-0 left-1/2 w-40 -translate-x-1/2 blur-3xl"
        style={{
          background:
            "linear-gradient(to right, rgba(51,255,255,0) 0%, rgba(51,255,255,0.18) 50%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* vignette for depth */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 50%, transparent 55%, rgba(0,0,0,0.45) 100%)",
        }}
      />

      {/* ---------------- CENTERPIECE ---------------- */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <h1 className="rise rise-1 font-display text-7xl font-light leading-none tracking-tight sm:text-8xl md:text-[10rem]">
          <span className="her-text italic">{words.you}</span>
          <span
            className="mx-3 inline-block align-middle text-white sm:mx-5"
            style={{
              textShadow:
                "0 0 22px rgba(51,255,255,0.7), 0 0 4px rgba(255,255,255,0.6)",
            }}
          >
            &amp;
          </span>
          <span className="him-text">{words.i}</span>
        </h1>

        {/* names ribbon: her glow on the left, you on the right */}
        <div className="rise rise-2 mt-12 flex items-center gap-4 text-xs uppercase tracking-[0.35em]">
          <span className="her-text font-display text-lg lowercase italic tracking-normal sm:text-xl">
            {HER.name}
          </span>
          <span className="text-white/40">—</span>
          <span className="font-display text-lg tracking-[0.3em] text-white sm:text-xl">
            {HIM.name}
          </span>
        </div>
      </div>

      {/* scroll hint — jumps down to the story */}
      <a
        href="#story"
        className="hint absolute inset-x-0 bottom-6 z-10 flex flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.4em] text-white/55 transition-colors hover:text-white"
        aria-label="Scroll to our story"
      >
        {hint}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 5v14M6 13l6 6 6-6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </section>
  );
}
