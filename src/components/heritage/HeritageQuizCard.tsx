"use client";

import { useState } from "react";
import { Award, CheckCircle2, RotateCcw, Sparkles, XCircle } from "lucide-react";

interface QuizQuestion {
  prompt: string;
  options: readonly string[];
  correctIndex: number;
  fact: string;
}

const HERITAGE_QUIZ_QUESTIONS: readonly QuizQuestion[] = [
  {
    prompt: "Which city hosted the 27th ICOM General Conference in November 2025?",
    options: ["Paris", "Dubai", "Kyoto", "Rome"],
    correctIndex: 1,
    fact: "Dubai hosted the 27th ICOM General Conference (11–17 Nov 2025), the first held in the MEASA region.",
  },
  {
    prompt: "Which natural oil is traditionally applied to palm-leaf manuscripts for flexibility and insect protection?",
    options: ["Linseed oil", "Citronella oil", "Mineral spirits", "Turpentine"],
    correctIndex: 1,
    fact: "Citronella / lemongrass oil is widely used in traditional Indian palm-leaf conservation alongside neem and clove preparations.",
  },
  {
    prompt: "What relative humidity range is generally recommended for mixed organic museum collections?",
    options: ["15% – 25% RH", "45% – 55% RH", "75% – 85% RH", "90% – 100% RH"],
    correctIndex: 1,
    fact: "Keeping RH steady near 45%–55% helps prevent organic materials from cracking, warping, or developing mould.",
  },
  {
    prompt: "What does CIDOC-CRM provide for international museums and archives?",
    options: [
      "Ticket pricing rules",
      "A semantic standard for cultural heritage documentation",
      "Climate alarm hardware",
      "Lighting wattage codes",
    ],
    correctIndex: 1,
    fact: "CIDOC Conceptual Reference Model (ISO 21127) standardises how museums exchange provenance and object metadata globally.",
  },
  {
    prompt: "Where is Keralam — Museum of History and Heritage located?",
    options: ["Kochi", "Kozhikode", "Thiruvananthapuram", "Thrissur"],
    correctIndex: 2,
    fact: "Keralam Museum of History and Heritage sits at Park View in Thiruvananthapuram, Kerala.",
  },
];

export function HeritageQuizCard() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = HERITAGE_QUIZ_QUESTIONS[index] ?? HERITAGE_QUIZ_QUESTIONS[0];
  if (!current) return null;

  const handleSelect = (optionIdx: number) => {
    if (selected !== null || finished) return;
    setSelected(optionIdx);
    if (optionIdx === current.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 >= HERITAGE_QUIZ_QUESTIONS.length) {
      setFinished(true);
    } else {
      setIndex((prev) => prev + 1);
      setSelected(null);
    }
  };

  const handleReset = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <section
      aria-label="Interactive Curator's Heritage Quiz"
      className="colourful-card flex h-full flex-col justify-between rounded-[18px] p-6 sm:p-7"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.08] pb-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-tight text-black">
            <Sparkles size={14} className="text-[var(--accent-bronze)]" aria-hidden="true" />
            <span>Museum &amp; Heritage Challenge</span>
          </span>
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 tabular-nums">
            Score {score}/{HERITAGE_QUIZ_QUESTIONS.length}
          </span>
        </div>

        {finished ? (
          <div className="py-6 text-center">
            <Award
              size={34}
              className="mx-auto text-[var(--accent-forest)]"
              aria-hidden="true"
            />
            <h3 className="mt-3 text-lg font-bold tracking-[-0.02em] text-black">
              Curator Score: {score} out of {HERITAGE_QUIZ_QUESTIONS.length}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
              {score >= 4
                ? "Excellent museology and conservation instincts — ready for international collections."
                : "Great warm-up! Explore the Portfolio Dossier or Career Resources to dive deeper."}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="heritage-accent-pill mt-5 inline-flex items-center gap-1.5 rounded-[10px] px-4 py-2 text-xs font-semibold transition hover:opacity-90"
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>Play Again</span>
            </button>
          </div>
        ) : (
          <div className="mt-4">
            <p className="text-[11px] font-semibold tracking-wide text-[#64748b] uppercase tabular-nums">
              Question {index + 1} of {HERITAGE_QUIZ_QUESTIONS.length}
            </p>
            <h3 className="mt-1.5 text-sm font-bold leading-snug text-black sm:text-base">
              {current.prompt}
            </h3>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {current.options.map((opt, optIdx) => {
                const isChosen = selected === optIdx;
                const isCorrect = optIdx === current.correctIndex;
                let stateClass =
                  "border-black/10 bg-white/80 text-black hover:border-black/30";

                if (selected !== null) {
                  if (isCorrect) {
                    stateClass =
                      "border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold";
                  } else if (isChosen) {
                    stateClass = "border-rose-500 bg-rose-50 text-rose-950";
                  } else {
                    stateClass = "border-black/5 bg-white/50 text-black/50";
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={selected !== null}
                    onClick={() => handleSelect(optIdx)}
                    className={`flex items-center justify-between gap-2 rounded-[10px] border px-3 py-2 text-left text-xs transition ${stateClass}`}
                  >
                    <span>{opt}</span>
                    {selected !== null && isCorrect ? (
                      <CheckCircle2 size={14} className="shrink-0 text-emerald-700" aria-hidden="true" />
                    ) : selected !== null && isChosen ? (
                      <XCircle size={14} className="shrink-0 text-rose-600" aria-hidden="true" />
                    ) : null}
                  </button>
                );
              })}
            </div>

            {selected !== null ? (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-black/[0.06] bg-white/85 px-3.5 py-2.5 text-xs text-[#334155]">
                <p className="flex-1 leading-relaxed">{current.fact}</p>
                <button
                  type="button"
                  onClick={handleNext}
                  className="heritage-accent-pill shrink-0 rounded-[8px] px-3 py-1.5 text-xs font-semibold transition hover:opacity-90"
                >
                  {index + 1 >= HERITAGE_QUIZ_QUESTIONS.length ? "Finish →" : "Next →"}
                </button>
              </div>
            ) : null}
          </div>
        )}
      </div>

      <p className="mt-4 border-t border-black/[0.08] pt-3 text-[11px] font-medium text-[#64748b]">
        Interactive museology micro-game · Verified heritage practice facts
      </p>
    </section>
  );
}
