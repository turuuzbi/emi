"use client";

import { useLanguage, type Lang } from "./i18n";

const LABELS: Record<Lang, string> = { en: "EN", mn: "МН" };

export default function LangToggle() {
  const { lang, setLang } = useLanguage();
  return (
    <div className="fixed right-4 top-4 z-50 flex items-center gap-1 rounded-full border border-white/15 bg-black/40 p-1 backdrop-blur-md">
      {(["en", "mn"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-3 py-1 text-xs font-medium uppercase tracking-widest transition-colors ${
            lang === l
              ? "bg-white text-black"
              : "text-white/55 hover:text-white"
          }`}
        >
          {LABELS[l]}
        </button>
      ))}
    </div>
  );
}
