"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { notifyFeedback } from "@/lib/feedback";

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const HERITAGE_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "icom-definition",
    question:
      "Which principle did the 2022 International Council of Museums definition explicitly add to describe museums?",
    options: [
      "Accessibility, inclusivity, diversity and sustainability",
      "Mandatory admission fees for all public galleries",
      "Commercial resale of deaccessioned collections",
      "Restricting archives exclusively to academic fellows",
    ],
    correctIndex: 0,
    explanation:
      "The ICOM Extraordinary General Assembly in Prague (24 August 2022) highlighted accessibility, inclusivity, diversity, and sustainability.",
  },
  {
    id: "relative-humidity",
    question:
      "Why do preventive conservators monitor sudden fluctuations in relative humidity around organic manuscripts and artworks?",
    options: [
      "Stable humidity speeds up natural mineral pigment fading",
      "Rapid moisture swings cause mechanical expansion, warping and embrittlement",
      "Higher humidity is required to keep iron gall ink liquid on paper",
      "Relative humidity affects only stone sculpture",
    ],
    correctIndex: 1,
    explanation:
      "Organic materials such as paper, palm leaf, parchment, and wood absorb and release moisture, so sharp humidity shifts create mechanical stress.",
  },
  {
    id: "unesco-1972",
    question:
      "In which year did UNESCO adopt the World Heritage Convention linking cultural and natural heritage conservation?",
    options: ["1958", "1972", "1986", "1994"],
    correctIndex: 1,
    explanation:
      "UNESCO adopted the Convention Concerning the Protection of the World Cultural and Natural Heritage in 1972.",
  },
  {
    id: "pattanam-horizon",
    question:
      "Early historic archaeological research associated with Pattanam in Ernakulam district focuses primarily on which broad timeframe?",
    options: [
      "Eighteenth-century colonial fortifications",
      "Third century BCE to fifth century CE",
      "Late nineteenth-century industrial railways",
      "Pleistocene cave occupations only",
    ],
    correctIndex: 1,
    explanation:
      "Research on Pattanam's early historic trading settlement examines material evidence from roughly the 3rd century BCE to the 5th century CE.",
  },
  {
    id: "vazhachal-dpr",
    question:
      "What document was prepared for transforming the Vazhachal information centre into a natural history museum?",
    options: [
      "A 20-chapter detailed project report covering exhibits, biophilic design and revenue planning",
      "A single-page flyer for ticketing prices",
      "An exclusive international touring loan agreement",
      "A municipal road maintenance tender",
    ],
    correctIndex: 0,
    explanation:
      "Akhil T J prepared the project proposal and a 20-chapter detailed project report (DPR) for the Vazhachal Forest Museum.",
  },
];

export function HeritageQuizCard() {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const score = HERITAGE_QUIZ_QUESTIONS.reduce((sum, item) => {
    return answers[item.id] === item.correctIndex ? sum + 1 : sum;
  }, 0);

  return (
    <section
      aria-labelledby="heritage-quiz-heading"
      className="colourful-card rounded-[18px] p-6 text-left sm:p-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-black/[0.08] pb-4">
        <div className="max-w-[70ch]">
          <h2 id="heritage-quiz-heading" className="gallery-h2 text-black">
            Museum and heritage quiz
          </h2>
          <p className="mt-1 text-sm text-[#475569]">Five questions on museums and heritage.</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full border border-emerald-700/20 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-950">
            Score: {score} of {HERITAGE_QUIZ_QUESTIONS.length}
          </span>
          {answeredCount > 0 ? (
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                notifyFeedback("Quiz reset.", "info");
              }}
              className="inline-flex items-center gap-1.5 rounded-[10px] border border-black/15 bg-white px-3 py-1.5 text-xs font-medium text-black hover:border-black"
            >
              <RotateCcw size={12} aria-hidden="true" />
              <span>Reset quiz</span>
            </button>
          ) : null}
        </div>
      </div>

      <ol className="mt-6 space-y-6">
        {HERITAGE_QUIZ_QUESTIONS.map((item, qIndex) => {
          const selected = answers[item.id];
          const isAnswered = typeof selected === "number";
          const isCorrect = selected === item.correctIndex;

          return (
            <li
              key={item.id}
              className="max-w-[75ch] border-b border-black/[0.06] pb-5 last:border-none last:pb-0"
            >
              <p className="text-sm font-semibold text-black">
                {qIndex + 1}. {item.question}
              </p>

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {item.options.map((option, optIndex) => {
                  const chosen = selected === optIndex;
                  const rightOption = optIndex === item.correctIndex;

                  let buttonStyle =
                    "border-black/12 bg-white/85 text-black hover:border-black/35";
                  if (isAnswered) {
                    if (rightOption) {
                      buttonStyle =
                        "border-emerald-700 bg-emerald-50 text-emerald-950 font-semibold";
                    } else if (chosen) {
                      buttonStyle = "border-[#b42318] bg-[#fef3f2] text-[#912018]";
                    } else {
                      buttonStyle = "border-black/8 bg-white/60 text-[#64748b]";
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [item.id]: optIndex,
                        }))
                      }
                      aria-pressed={chosen}
                      className={`rounded-[10px] border px-3.5 py-2.5 text-left text-xs leading-relaxed transition ${buttonStyle}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {isAnswered ? (
                <p
                  className={`mt-2.5 text-xs leading-relaxed ${
                    isCorrect ? "text-emerald-900" : "text-[#475569]"
                  }`}
                >
                  <strong className="text-black">
                    {isCorrect ? "Correct: " : "Answer: "}
                  </strong>
                  {item.explanation}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
