"use client";

import { useState } from "react";
import { HER, HIM, LETTERS } from "./content";
import { Reveal } from "./Reveal";
import { useLanguage } from "./i18n";

export default function Letters() {
  const { lang } = useLanguage();
  const [open, setOpen] = useState<number | null>(0); // first letter open by default

  return (
    <section
      id="letters"
      className="relative w-full overflow-hidden px-6 py-28 sm:py-36"
      style={{
        background:
          "linear-gradient(to bottom, #000000 0%, #02110d 35%, #031a14 100%)",
      }}
    >
      {/* her glow — these are her space */}
      <div
        className="pointer-events-none absolute left-1/2 top-10 h-96 w-xl -translate-x-1/2 rounded-full blur-[130px]"
        style={{ background: "radial-gradient(circle, rgba(51,255,153,0.14), transparent 70%)" }}
      />

      {/* heading */}
      <Reveal className="relative mx-auto mb-16 max-w-2xl text-center">
        <p className="mb-4 text-[0.7rem] font-medium uppercase tracking-[0.5em] text-[#33ffcc]/70">
          {lang === "en" ? "letters" : "захидлууд"}
        </p>
        <h2 className="font-display text-5xl font-light tracking-tight text-white sm:text-6xl">
          {lang === "en" ? (
            <>
              for <span className="her-text italic">{HER.name}</span>
            </>
          ) : (
            <>
              <span className="her-text italic">{HER.name}</span> минь
            </>
          )}
        </h2>
      </Reveal>

      {/* the letters */}
      <div className="relative mx-auto max-w-2xl space-y-5">
        {LETTERS.map((l, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={i}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="group w-full rounded-2xl border border-[#33ff99]/20 bg-white/2.5 p-6 text-left backdrop-blur-sm transition-all duration-300 hover:border-[#33ff99]/45 hover:bg-white/4 sm:p-8"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <time className="text-[0.7rem] uppercase tracking-[0.35em] text-[#33ff99]/80">
                    {l.date[lang]}
                  </time>
                  <span className="text-[0.7rem] uppercase tracking-[0.3em] text-white/40 transition-colors group-hover:text-white/70">
                    {isOpen
                      ? lang === "en"
                        ? "close"
                        : "хаах"
                      : lang === "en"
                        ? "read"
                        : "унших"}
                  </span>
                </div>

                {l.title && (
                  <h3 className="mt-3 font-display text-2xl font-light text-white sm:text-3xl">
                    {l.title[lang]}
                  </h3>
                )}

                <p
                  className={`mt-3 whitespace-pre-line font-display text-lg italic leading-relaxed text-white/85 sm:text-xl ${
                    isOpen ? "" : "line-clamp-2"
                  }`}
                >
                  {l.body[lang]}
                </p>

                {isOpen && (
                  <p className="her-text mt-6 text-right font-display text-lg not-italic sm:text-xl">
                    — {HIM.name}
                  </p>
                )}
              </button>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
