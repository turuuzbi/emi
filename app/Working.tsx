"use client";

import { WORKING } from "./content";
import { Reveal } from "./Reveal";
import { useLanguage } from "./i18n";

export default function Working() {
  const { lang } = useLanguage();

  return (
    <section
      id="working"
      className="relative w-full overflow-hidden px-6 py-28 sm:py-36"
      style={{
        background:
          "linear-gradient(to bottom, #000000 0%, #02110d 60%, #000000 100%)",
      }}
    >
      {/* a single, quiet glow — his effort reaching toward her green */}
      <div
        className="pointer-events-none absolute right-0 top-24 h-96 w-96 rounded-full blur-[130px]"
        style={{ background: "radial-gradient(circle, rgba(51,255,153,0.10), transparent 70%)" }}
      />

      {/* heading */}
      <Reveal className="relative mx-auto mb-6 max-w-2xl text-center">
        <p className="mb-4 text-[0.7rem] font-medium uppercase tracking-[0.5em] text-[#33ffcc]/70">
          {lang === "en" ? "what i'm working on" : "миний хичээж буй зүйлс"}
        </p>
        <h2 className="font-display text-5xl font-light tracking-tight text-white sm:text-6xl">
          {lang === "en" ? (
            <>
              showing it, not just <span className="her-text italic">saying it</span>
            </>
          ) : (
            <>
              хэлэхээс илүү <span className="her-text italic">үйлдлээрээ</span>
            </>
          )}
        </h2>
      </Reveal>

      {/* honest sub-line: these are unfinished, on purpose */}
      <Reveal className="relative mx-auto mb-16 max-w-md text-center" delay={120}>
        <p className="text-sm leading-relaxed text-white/45 sm:text-base">
          {lang === "en"
            ? "None of this is finished — that's the point. You'll see it over time, not in a promise."
            : "Эдгээрийн нэг нь ч дуусаагүй — гол нь тэр. Чи үүнийг амлалтаас биш, цаг хугацаагаар харах болно."}
        </p>
      </Reveal>

      {/* the work */}
      <div className="relative mx-auto max-w-2xl space-y-5">
        {WORKING.map((w, i) => (
          <Reveal key={i} delay={i * 80}>
            <div className="relative overflow-hidden rounded-2xl border border-[#33ff99]/20 bg-white/2.5 p-6 backdrop-blur-sm sm:p-8">
              {/* left accent bar — an open line, never quite full: in progress */}
              <span
                className="pointer-events-none absolute inset-y-6 left-0 w-px"
                style={{
                  background:
                    "linear-gradient(to bottom, transparent, rgba(51,255,153,0.7) 20%, rgba(51,255,255,0.5) 70%, transparent)",
                }}
              />

              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-light text-white sm:text-3xl">
                  {w.title[lang]}
                </h3>
                <span className="shrink-0 text-[0.7rem] uppercase tracking-[0.3em] text-[#33ff99]/60">
                  {lang === "en" ? "in progress" : "хийгдэж байна"}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
                {w.body[lang]}
              </p>

              {w.note && (
                <p className="her-text mt-4 font-display text-base italic sm:text-lg">
                  {w.note[lang]}
                </p>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
