"use client";

import { useEffect, useState } from "react";
import { ArrowRight, RotateCcw, Shuffle, Sparkles } from "lucide-react";
import { notifyFeedback } from "@/lib/feedback";

interface QuizSeedQuestion {
  id: string;
  topic: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

interface ActiveQuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const ROUND_SIZE = 10;

const HERITAGE_QUIZ_BANK: ReadonlyArray<QuizSeedQuestion> = [
  {
    id: "icom-2022",
    topic: "ICOM Definition",
    question:
      "Which four principles did ICOM's 2022 Prague Extraordinary General Assembly add to the museum definition?",
    options: [
      "Accessibility, inclusivity, diversity and sustainability",
      "Mandatory admission fees for every visitor",
      "Commercial auctioning of accessioned works",
      "Restricting archives exclusively to academic fellows",
    ],
    correctIndex: 0,
    explanation:
      "The updated 2022 ICOM definition highlights accessibility, inclusivity, diversity, and sustainability.",
  },
  {
    id: "rh-fluctuation",
    topic: "Preventive Care",
    question:
      "Why do preventive conservators control rapid relative humidity swings around organic manuscripts and timber?",
    options: [
      "Moisture swings cause expansion, warping and embrittlement",
      "Humidity affects only granite and marble sculpture",
      "High humidity preserves iron gall ink on paper indefinitely",
      "Dry air permanently darkens mineral blues overnight",
    ],
    correctIndex: 0,
    explanation:
      "Organic materials absorb and release moisture, so sudden RH shifts induce mechanical stress and cracking.",
  },
  {
    id: "unesco-1972",
    topic: "World Heritage",
    question:
      "In which year did UNESCO adopt the World Heritage Convention linking cultural and natural conservation?",
    options: ["1972", "1958", "1986", "1994"],
    correctIndex: 0,
    explanation:
      "UNESCO adopted the World Heritage Convention in November 1972.",
  },
  {
    id: "pattanam-date",
    topic: "Kerala Archaeology",
    question:
      "Early historic maritime research at Pattanam in Ernakulam focuses mainly on which broad era?",
    options: [
      "Third century BCE to fifth century CE",
      "Eighteenth-century coastal forts",
      "Late nineteenth-century railways",
      "Pleistocene cave occupations only",
    ],
    correctIndex: 0,
    explanation:
      "Pattanam excavations examine Early Historic Indian Ocean trade layers roughly from the 3rd century BCE to 5th century CE.",
  },
  {
    id: "vazhachal-dpr",
    topic: "Museum Planning",
    question:
      "What core planning document was prepared for transforming the Vazhachal information centre into a natural history museum?",
    options: [
      "A 20-chapter detailed project report covering exhibits, biophilic design and revenue",
      "A single-page ticketing leaflet",
      "A municipal road surfacing contract",
      "An exclusive touring art loan treaty",
    ],
    correctIndex: 0,
    explanation:
      "Akhil T J authored a 20-chapter detailed project report (DPR) for the Vazhachal Forest Museum.",
  },
  {
    id: "unesco-2003-ich",
    topic: "Intangible Heritage",
    question:
      "Which 2003 UNESCO convention focuses on safeguarding oral traditions, performing arts, and traditional craftsmanship?",
    options: [
      "Convention for the Safeguarding of the Intangible Cultural Heritage",
      "Hague Convention for Archaeological Sites",
      "Washington Cultural Property Tariff Accord",
      "Venice Charter on Cast Iron Structures",
    ],
    correctIndex: 0,
    explanation:
      "UNESCO's 2003 Convention specifically safeguards intangible cultural heritage alongside tangible monuments.",
  },
  {
    id: "light-lux",
    topic: "Exhibition Lighting",
    question:
      "Which conservation practice reduces light fading on watercolours, textiles, and palm-leaf manuscripts on display?",
    options: [
      "Controlling lux intensity, filtering UV, and rotating sensitive objects",
      "Using unshielded direct sunlight for natural colour balance",
      "Increasing halogen wattage to dry the vitrine air",
      "Keeping lights at maximum output 24 hours daily",
    ],
    correctIndex: 0,
    explanation:
      "Limiting visible illuminance (commonly ~50 lux for sensitive paper/textiles), blocking UV, and rotating items slows photochemical damage.",
  },
  {
    id: "reversibility",
    topic: "Conservation Ethics",
    question:
      "What does minimal intervention and retreatability mean in object conservation?",
    options: [
      "Using stable, documented treatments that do not prevent future care",
      "Replacing historic fabric with modern paint wherever worn",
      "Applying irreversible epoxy resins across entire surfaces",
      "Discarding broken fragments during restoration",
    ],
    correctIndex: 0,
    explanation:
      "Modern conservation prefers minimal, well-documented treatments that preserve original material and allow safe retreatability.",
  },
  {
    id: "palm-leaf-care",
    topic: "Manuscript Care",
    question:
      "Traditionally, how are incised palm-leaf (grantha/olai) manuscripts stored safely in dry archive rooms?",
    options: [
      "Wrapped in breathable unbleached cotton cloth between rigid boards",
      "Laminated inside heat-sealed PVC sleeves",
      "Stacked loosely upright without support cords",
      "Soaked monthly in tap water",
    ],
    correctIndex: 0,
    explanation:
      "Breathable natural cloth wraps and rigid wooden boards maintain flat tension while protecting manuscripts from dust and pests.",
  },
  {
    id: "ipm-museums",
    topic: "Collection Protection",
    question:
      "What does Integrated Pest Management (IPM) prioritize before using chemical fumigants in museum stores?",
    options: [
      "Prevention, sealed building envelopes, quarantine, and sticky trap monitoring",
      "Weekly broad-spectrum pesticide fogging across galleries",
      "Storing unprocessed timber beside rare paper collections",
      "Keeping food waste inside collection storage rooms",
    ],
    correctIndex: 0,
    explanation:
      "IPM relies on exclusion, housekeeping, incoming quarantine, and regular trap inspection to minimize chemical risks.",
  },
  {
    id: "hague-1954",
    topic: "International Law",
    question:
      "What is the primary purpose of the 1954 Hague Convention in cultural heritage policy?",
    options: [
      "Protecting cultural property in the event of armed conflict",
      "Standardising museum gift-shop tax rates",
      "Regulating deep-sea commercial fisheries",
      "Indexing nineteenth-century postal stamps",
    ],
    correctIndex: 0,
    explanation:
      "The 1954 Hague Convention establishes international protection and the Blue Shield emblem for cultural sites during armed conflict.",
  },
  {
    id: "accession-number",
    topic: "Museum Documentation",
    question:
      "Why do registrars assign a unique accession number directly to each catalogued collection object?",
    options: [
      "To link the physical object permanently to its provenance and legal records",
      "To estimate commercial auction reserve pricing weekly",
      "To mark objects ready for immediate disposal",
      "To track only temporary cafe furniture",
    ],
    correctIndex: 0,
    explanation:
      "Accession numbers provide unambiguous traceability between physical holdings, catalogue files, and legal title.",
  },
  {
    id: "venice-charter",
    topic: "Built Heritage",
    question:
      "Which 1964 international document outlines conservation principles requiring replacements on historic monuments to remain distinguishable from original fabric?",
    options: [
      "The Venice Charter",
      "The Kyoto Energy Protocol",
      "The Geneva Maritime Agreement",
      "The Antwerp Port Statute",
    ],
    correctIndex: 0,
    explanation:
      "The 1964 Venice Charter emphasizes authenticity, scientific evidence, and honest distinction of new restoration work.",
  },
  {
    id: "icomos-role",
    topic: "Advisory Bodies",
    question:
      "What is the full name of ICOMOS, the international advisory body for cultural World Heritage sites?",
    options: [
      "International Council on Monuments and Sites",
      "Institute for Coastal Marine Observation Systems",
      "International Consortium of Modern Office Studios",
      "Intergovernmental Centre for Mineral Operations",
    ],
    correctIndex: 0,
    explanation:
      "ICOMOS stands for the International Council on Monuments and Sites.",
  },
  {
    id: "acid-free-storage",
    topic: "Archival Storage",
    question:
      "Why are archival photographs and paper records housed in lignin-free, acid-free enclosures?",
    options: [
      "Acidic paper accelerates yellowing, embrittlement, and image deterioration",
      "Acid-free folders generate extra moisture inside vaults",
      "Standard newsprint protects silver gelatin emulsions better",
      "Acidity makes ink brighter under UV light",
    ],
    correctIndex: 0,
    explanation:
      "Chemically stable, acid-free and lignin-free housing prevents acid migration that weakens cellulose fibres.",
  },
  {
    id: "unesco-1970",
    topic: "Illicit Trafficking",
    question:
      "What urgent challenge does the 1970 UNESCO Convention address for museums and archaeological institutions?",
    options: [
      "Preventing illicit import, export, and transfer of cultural property",
      "Financing high-speed rail lines through heritage parks",
      "Removing provenance checks before museum acquisitions",
      "Standardising museum cafe seating capacity",
    ],
    correctIndex: 0,
    explanation:
      "The 1970 UNESCO Convention obligates states and institutions to combat looting and illicit antiquities trade.",
  },
  {
    id: "condition-report",
    topic: "Exhibitions",
    question:
      "When is a formal condition report normally completed during a museum exhibition loan?",
    options: [
      "Before packing, upon unpacking on arrival, and after return transit",
      "Only ten years after the exhibition closes",
      "Exclusively when a frame breaks in storage",
      "Only for outdoor steel benches",
    ],
    correctIndex: 0,
    explanation:
      "Condition checks at dispatch, installation, and return establish baseline object stability and transit responsibility.",
  },
  {
    id: "nara-authenticity",
    topic: "Heritage Theory",
    question:
      "What important idea did the 1994 Nara Document on Authenticity introduce into global conservation?",
    options: [
      "Authenticity must be judged within each culture's specific heritage context and traditions",
      "Only stone architecture qualifies as authentic cultural heritage",
      "Wooden temples cannot qualify as heritage after repairs",
      "All regional building skills should be replaced with concrete",
    ],
    correctIndex: 0,
    explanation:
      "The Nara Document broadened conservation respect for cultural diversity, living craft traditions, and varied material renewal practices.",
  },
  {
    id: "stratigraphy",
    topic: "Archaeology",
    question:
      "In archaeological excavation, what does the law of superposition help researchers establish?",
    options: [
      "Undisturbed deeper soil layers are generally older than layers above them",
      "Surface finds are always older than sealed trench deposits",
      "Ceramic sherds dissolve within five years of burial",
      "Soil colour alone reveals exact calendar dates without context",
    ],
    correctIndex: 0,
    explanation:
      "Stratigraphic superposition forms the relative chronological backbone of field archaeology.",
  },
  {
    id: "provenance-research",
    topic: "Collections Ethics",
    question:
      "Why do museum ethics codes emphasize thorough provenance research before acquiring objects?",
    options: [
      "To verify lawful ownership history and guard against looted or unethically removed heritage",
      "To hide donor identities from collection registrars",
      "To speed up unrecorded cash purchases without receipts",
      "To convert historic objects into consumable supplies",
    ],
    correctIndex: 0,
    explanation:
      "Ethical acquisition requires transparent ownership documentation and compliance with national and international heritage law.",
  },
];

function shuffleArray<T>(items: ReadonlyArray<T>): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i]!;
    arr[i] = arr[j]!;
    arr[j] = tmp;
  }
  return arr;
}

function buildQuizRound(deterministic = false): ActiveQuizQuestion[] {
  const picked = deterministic
    ? HERITAGE_QUIZ_BANK.slice(0, ROUND_SIZE)
    : shuffleArray(HERITAGE_QUIZ_BANK).slice(0, ROUND_SIZE);

  return picked.map((item) => {
    if (deterministic) {
      return {
        id: item.id,
        topic: item.topic,
        question: item.question,
        options: [...item.options],
        correctIndex: item.correctIndex,
        explanation: item.explanation,
      };
    }

    const correctText = item.options[item.correctIndex]!;
    const shuffledOptions = shuffleArray(item.options);
    return {
      id: item.id,
      topic: item.topic,
      question: item.question,
      options: shuffledOptions,
      correctIndex: shuffledOptions.indexOf(correctText),
      explanation: item.explanation,
    };
  });
}

export function HeritageQuizCard() {
  const [roundNumber, setRoundNumber] = useState(1);
  const [questions, setQuestions] = useState<ActiveQuizQuestion[]>(() => buildQuizRound(true));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // Shuffle on initial client mount so every session starts fresh without SSR mismatch
  useEffect(() => {
    setQuestions(buildQuizRound(false));
  }, []);

  const currentQuestion = questions[currentIndex] ?? questions[0]!;
  const isAnswered = selectedOption !== null;
  const isCorrect = isAnswered && selectedOption === currentQuestion.correctIndex;

  const startNewRound = (announce = true) => {
    setQuestions(buildQuizRound(false));
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
    setRoundNumber((r) => r + 1);
    if (announce) {
      notifyFeedback("New shuffled 10-question round ready.", "success");
    }
  };

  const handleSelectOption = (optIndex: number) => {
    if (isAnswered) return;
    setSelectedOption(optIndex);
    if (optIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      setFinished(true);
      notifyFeedback(`Round complete: ${score} of ${questions.length}.`, "success");
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
  };

  return (
    <section
      id="games"
      aria-labelledby="heritage-quiz-heading"
      className="colourful-card overflow-hidden rounded-[18px] text-left"
    >
      <div
        aria-hidden="true"
        className="h-1.5 w-full bg-gradient-to-r from-emerald-600 via-amber-500 to-indigo-600"
      />

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.08] pb-3.5">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                <Sparkles size={11} aria-hidden="true" />
                <span>Round {roundNumber}</span>
              </span>
              <span className="rounded-full border border-amber-500/30 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-950">
                {HERITAGE_QUIZ_BANK.length}-question shuffled pool
              </span>
            </div>
            <h2 id="heritage-quiz-heading" className="mt-1.5 text-lg font-bold tracking-[-0.02em] text-black">
              Museum and heritage quiz
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full border border-emerald-700/25 bg-emerald-50 px-3 py-1 text-xs font-bold tabular-nums text-emerald-950">
              Score: {score} of {ROUND_SIZE}
            </span>
            <button
              type="button"
              onClick={() => startNewRound(true)}
              aria-label="Shuffle a new 10-question quiz round"
              title="New shuffled round"
              className="inline-flex h-8 items-center gap-1 rounded-[8px] border border-black/15 bg-white px-2.5 text-xs font-semibold text-black hover:border-black"
            >
              <Shuffle size={12} aria-hidden="true" />
              <span>Shuffle</span>
            </button>
          </div>
        </div>

        {finished ? (
          <div className="mt-4 rounded-[12px] border border-emerald-600/25 bg-gradient-to-br from-emerald-50 via-white to-amber-50 p-4">
            <p className="text-xs font-bold text-[var(--accent-forest)]">Round finished</p>
            <p className="mt-1 text-xl font-bold text-black">
              Final score: {score} of {ROUND_SIZE}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
              Every round draws a freshly shuffled set of 10 questions and randomized answer choices.
            </p>
            <button
              type="button"
              onClick={() => startNewRound(true)}
              className="heritage-accent-pill mt-3.5 inline-flex items-center gap-1.5 rounded-[10px] px-4 py-2 text-xs font-semibold"
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>Play another shuffled round</span>
            </button>
          </div>
        ) : (
          <div className="mt-4">
            <div className="flex items-center justify-between gap-2 text-xs text-[#475569]">
              <span className="font-semibold text-[var(--accent-forest)]">
                Question {currentIndex + 1} of {ROUND_SIZE} — {currentQuestion.topic}
              </span>
              <span className="tabular-nums text-[11px]">
                {Math.round(((currentIndex + (isAnswered ? 1 : 0)) / ROUND_SIZE) * 100)}%
              </span>
            </div>

            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-amber-500 transition-all duration-200"
                style={{ width: `${((currentIndex + 1) / ROUND_SIZE) * 100}%` }}
              />
            </div>

            <p className="mt-3 max-w-[75ch] text-sm font-semibold leading-snug text-black">
              {currentQuestion.question}
            </p>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {currentQuestion.options.map((option, optIndex) => {
                const chosen = selectedOption === optIndex;
                const rightOption = optIndex === currentQuestion.correctIndex;

                let buttonStyle =
                  "border-black/12 bg-white text-black hover:border-[var(--accent-forest)] hover:bg-emerald-50/40";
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
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(optIndex)}
                    aria-pressed={chosen}
                    className={`rounded-[10px] border px-3 py-2 text-left text-xs leading-relaxed transition ${buttonStyle}`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {isAnswered ? (
              <div className="mt-3 flex flex-col gap-2.5 rounded-[10px] border border-black/10 bg-white/90 p-3 sm:flex-row sm:items-center sm:justify-between">
                <p className={`text-xs leading-relaxed ${isCorrect ? "text-emerald-900" : "text-[#475569]"}`}>
                  <strong className="text-black">{isCorrect ? "Correct: " : "Answer: "}</strong>
                  {currentQuestion.explanation}
                </p>
                <button
                  type="button"
                  onClick={handleNext}
                  className="heritage-accent-pill inline-flex shrink-0 items-center justify-center gap-1.5 rounded-[8px] px-3.5 py-2 text-xs font-semibold"
                >
                  <span>
                    {currentIndex + 1 >= ROUND_SIZE ? "Finish round" : "Next question"}
                  </span>
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
