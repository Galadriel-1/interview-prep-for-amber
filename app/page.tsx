"use client";

import { useState } from "react";
import questions from "./questions.json";

type Question = {
  id: number;
  question: string;
  tip: string;
  category: string;
};

const categoryLabels: Record<string, string> = {
  "transition-story": "Transition story",
  strengths: "Strengths",
  leadership: "Leadership",
  failure: "Failure",
  motivation: "Motivation",
  "culture-fit": "Culture fit",
};

const SECRET_ICON = "⭐";

export default function Home() {
  const [current, setCurrent] = useState<Question | null>(null);
  const [revealKey, setRevealKey] = useState(0);
  const [iconKey, setIconKey] = useState(0);

  const pickQuestion = () => {
    const pool =
      current === null
        ? questions
        : questions.filter((q) => q.id !== current.id);
    const next = pool[Math.floor(Math.random() * pool.length)];
    setCurrent(next);
    setRevealKey((k) => k + 1);
    setIconKey((k) => k + 1);
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-950 px-6 py-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(217,70,239,0.18),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(34,211,238,0.16),transparent_55%),radial-gradient(circle_at_50%_100%,rgba(251,191,36,0.12),transparent_60%)]" />

      {iconKey > 0 && (
        <span
          key={iconKey}
          aria-hidden="true"
          className="animate-secret-zoom pointer-events-none fixed left-0 top-0 z-0 text-7xl drop-shadow-[0_0_25px_rgba(251,191,36,0.6)] sm:text-8xl"
        >
          {SECRET_ICON}
        </span>
      )}

      <main className="z-10 flex w-full max-w-2xl flex-col items-center gap-10 text-center">
        <header className="flex flex-col gap-4">
          <span className="inline-block self-center rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
            Interview prep · PM mode
          </span>
          <h1 className="text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl">
            Hi Amber.
            <br />
            <span className="bg-gradient-to-r from-amber-300 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
              Let&apos;s practice.
            </span>
          </h1>
          <p className="text-base font-medium text-slate-300 sm:text-lg">
            20 sharp questions, built for tech PMs.
            <br className="hidden sm:block" />
            <span className="text-slate-400">
              No softballs. Click when you&apos;re ready.
            </span>
          </p>
        </header>

        <button
          onClick={pickQuestion}
          className="group relative overflow-hidden rounded-2xl bg-amber-400 px-10 py-5 text-base font-bold uppercase tracking-wider text-slate-950 shadow-[0_0_40px_rgba(251,191,36,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-300 hover:shadow-[0_0_60px_rgba(251,191,36,0.6)] active:translate-y-0 sm:text-lg"
        >
          {current ? "Hit me again" : "Give me a question"}
        </button>

        {current && (
          <article
            key={revealKey}
            className="animate-reveal w-full rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-left shadow-2xl backdrop-blur-sm sm:p-10"
          >
            <span className="inline-block rounded-md bg-fuchsia-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-fuchsia-300">
              {categoryLabels[current.category] ?? current.category}
            </span>
            <h2 className="mt-5 text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
              {current.question}
            </h2>
            <div className="mt-7 border-l-2 border-amber-400 pl-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                Tip
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                {current.tip}
              </p>
            </div>
          </article>
        )}
      </main>

      <footer className="z-10 mt-16 text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-500">
        Made for Amber · Go get it
      </footer>
    </div>
  );
}
