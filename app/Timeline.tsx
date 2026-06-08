"use client";

import Image from "next/image";
import { TIMELINE } from "./content";
import { Reveal } from "./Reveal";
import { useLanguage } from "./i18n";

export default function Timeline() {
  const { lang } = useLanguage();
  return (
    <section
      id="story"
      className="relative w-full overflow-hidden bg-black px-6 py-28 sm:py-36"
    >
      {/* her green nebula glows weaving into the night */}
      <div
        className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(51,255,153,0.18), transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-32 h-80 w-80 rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(51,255,255,0.12), transparent 70%)" }}
      />

      {/* heading */}
      <Reveal className="relative mx-auto mb-20 max-w-2xl text-center">
        <p className="mb-4 text-[0.7rem] font-medium uppercase tracking-[0.5em] text-[#33ffcc]/70">
          {lang === "en" ? "our story" : "бидний түүх"}
        </p>
        <h2 className="font-display text-5xl font-light tracking-tight text-white sm:text-6xl">
          {lang === "en" ? (
            <>
              how we got <span className="her-text italic">here</span>
            </>
          ) : (
            <>
              бид яаж <span className="her-text italic">энд</span> ирсэн вэ
            </>
          )}
        </h2>
      </Reveal>

      {/* the timeline */}
      <div className="relative mx-auto max-w-4xl">
        {/* the seam, continued — central glowing line */}
        <div
          className="pointer-events-none absolute bottom-0 left-4 top-0 w-px md:left-1/2 md:-translate-x-1/2"
          style={{
            background:
              "linear-gradient(to bottom, transparent, rgba(51,255,255,0.35) 10%, rgba(51,255,153,0.35) 90%, transparent)",
          }}
        />

        <div className="space-y-16 md:space-y-24">
          {TIMELINE.map((e, i) => {
            const her = i % 2 === 0; // alternate sides for rhythm
            const accent = her ? "#33ff99" : "#ffffff";
            return (
              <Reveal key={i}>
                <div className="relative md:grid md:grid-cols-2 md:gap-x-16">
                  {/* node on the seam */}
                  <span
                    className="absolute left-4 top-2 h-3 w-3 -translate-x-1/2 rounded-full md:left-1/2"
                    style={{
                      background: accent,
                      boxShadow: `0 0 16px 2px ${accent}`,
                    }}
                  />

                  <div
                    className={
                      her
                        ? "pl-12 md:pl-0 md:pr-16 md:text-right"
                        : "pl-12 md:col-start-2 md:pl-16"
                    }
                  >
                    <time
                      className="text-xs font-medium uppercase tracking-[0.35em]"
                      style={{ color: accent, opacity: 0.85 }}
                    >
                      {e.date[lang]}
                    </time>
                    <h3 className="mt-3 font-display text-3xl font-light text-white sm:text-4xl">
                      {e.title[lang]}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
                      {e.body[lang]}
                    </p>

                    {e.photo && (
                      <div className={`mt-5 w-full max-w-sm ${her ? "md:ml-auto" : ""}`}>
                        <div
                          className="relative aspect-4/3 overflow-hidden rounded-xl border"
                          style={{ borderColor: `${accent}33` }}
                        >
                          <Image
                            src={e.photo}
                            alt={e.title[lang]}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 384px"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
