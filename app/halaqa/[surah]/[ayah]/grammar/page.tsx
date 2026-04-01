"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "next/navigation";
import AL_FATIHAH from "@/data/al-fatihah";
import type { AyahLesson, QuranicWord } from "@/data/types";
import GeometricBackground from "@/components/shared/GeometricBackground";
import { useGameStore } from "@/store/useGameStore";

const wordColors: Record<string, string> = {
  ism: "#4ade80",
  fil: "#60a5fa",
  harf: "#f87171",
  rafa: "#c084fc",
  mubtada: "#a78bfa",
  khabar: "#34d399",
  nasb: "#fb923c",
  mafulbih: "#fb923c",
  jarr: "#2dd4bf",
  mudafilayh: "#2dd4bf",
  jazm: "#94a3b8",
  sifah: "#fbbf24",
  mudaf: "#fbbf24",
  amr: "#60a5fa",
  nahi: "#f87171",
  istiara: "#f472b6",
  tashbih: "#f472b6",
  tibaq: "#fbbf24",
  ijaz: "#fde047",
  fail: "#38bdf8",
};

const getWordColor = (type: string) => wordColors[type] ?? "#C9922A";

const OPTION_POOL = ["ism", "fil", "harf", "sifah", "mudaf", "mafulbih"] as const;

function wordTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    ism: "Noun (اسم)",
    fil: "Verb (فِعل)",
    harf: "Particle (حرف)",
    sifah: "Adjective (صِفَة)",
    mudaf: "Construct (مُضَاف)",
    mudafilayh: "Genitive (مُضَاف إِلَيْه)",
    mafulbih: "Object (مَفْعُول بِه)",
    mubtada: "Subject (مُبْتَدَأ)",
    khabar: "Predicate (خَبَر)",
    rafa: "Nominative (مَرْفُوع)",
    jarr: "Genitive (مَجْرُور)",
    nasb: "Accusative (مَنْصُوب)",
    amr: "Command (فِعْل أَمْر)",
    nahi: "Prohibition (فِعْل نَهْي)",
    fail: "Verb (فاعل)",
    jazm: "Jazm (مَجْزُوم)",
    istiara: "Metaphor (استعارة)",
    tashbih: "Simile (تشبيه)",
    tibaq: "Contrast (طباق)",
    ijaz: "Ellipsis (إيجاز)",
  };
  return labels[type] ?? type;
}

function legendLabel(type: string): string {
  const short: Record<string, string> = {
    ism: "Noun",
    fil: "Verb",
    harf: "Particle",
    sifah: "Adjective",
    mudaf: "Construct",
    mudafilayh: "Genitive",
    mafulbih: "Object",
    mubtada: "Subject",
    khabar: "Predicate",
    rafa: "Rafa",
    nasb: "Nasb",
    jarr: "Jarr",
    jazm: "Jazm",
    amr: "Command",
    nahi: "Prohibition",
    fail: "Doer",
    istiara: "Metaphor",
    tashbih: "Simile",
    tibaq: "Tibaq",
    ijaz: "Ijaz",
  };
  return short[type] ?? wordTypeLabel(type);
}

function buildQuizOptions(correct: string, pool: readonly string[]) {
  const wrong = pool
    .filter((p) => p !== correct)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  const opts = [correct, ...wrong].sort(() => Math.random() - 0.5);
  return {
    options: opts.map((o) => wordTypeLabel(o)),
    rawOptions: opts,
    answerIndex: opts.indexOf(correct),
  };
}

export default function GrammarPage() {
  const params = useParams<{ surah: string; ayah: string }>();
  const surahSlug = typeof params.surah === "string" ? params.surah : params.surah?.[0] ?? "1";
  const ayahSlug = typeof params.ayah === "string" ? params.ayah : params.ayah?.[0] ?? "1";

  const lesson =
    AL_FATIHAH.find((a: AyahLesson) => a.ayahNumber === Number(ayahSlug)) ?? AL_FATIHAH[0];

  const [selectedWord, setSelectedWord] = useState<QuranicWord | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [quizActive, setQuizActive] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [quizResults, setQuizResults] = useState<boolean[]>([]);
  const [halaqaComplete, setHalaqaComplete] = useState(false);
  const [tappedArabic, setTappedArabic] = useState<Set<string>>(() => new Set());
  const [quizIrabExpanded, setQuizIrabExpanded] = useState(false);
  const [displayXp, setDisplayXp] = useState(0);

  const addXP = useGameStore((s) => s.addXP);
  const completeHalaqa = useGameStore((s) => s.completeHalaqa);
  const awardedRef = useRef(false);

  const quizQuestions = useMemo(() => {
    const n = lesson.words.length || 1;
    const xpEach = Math.floor(lesson.xpGrammar / n);
    return lesson.words.map((word) => {
      const { options, answerIndex } = buildQuizOptions(word.type, OPTION_POOL);
      return {
        question: `What type of word is ${word.arabic} (${word.translation})?`,
        arabicDisplay: word.arabic,
        transliteration: word.transliteration,
        options,
        answerIndex,
        explanation: word.irab,
        word,
        xp: xpEach,
      };
    });
  }, [lesson]);

  const uniqueTypes = useMemo(
    () => [...new Set(lesson.words.map((w) => w.type))],
    [lesson.words]
  );

  const allWordsTapped =
    lesson.words.length > 0 && lesson.words.every((w) => tappedArabic.has(w.arabic));

  useEffect(() => {
    if (!halaqaComplete) return;
    let frame = 0;
    const total = lesson.xpGrammar;
    const steps = 40;
    const id = setInterval(() => {
      frame += 1;
      setDisplayXp(Math.round((frame / steps) * total));
      if (frame >= steps) {
        setDisplayXp(total);
        clearInterval(id);
      }
    }, 25);
    return () => clearInterval(id);
  }, [halaqaComplete, lesson.xpGrammar]);

  useEffect(() => {
    if (!halaqaComplete || awardedRef.current) return;
    awardedRef.current = true;
    addXP(lesson.xpGrammar);
    completeHalaqa(`${surahSlug}-${ayahSlug}-grammar`);
  }, [halaqaComplete, lesson.xpGrammar, surahSlug, ayahSlug, addXP, completeHalaqa]);

  useEffect(() => {
    setQuizIrabExpanded(false);
  }, [quizIndex]);

  const handleWordClick = useCallback((word: QuranicWord) => {
    setSelectedWord(word);
    setPanelOpen(true);
    setTappedArabic((prev) => new Set(prev).add(word.arabic));
  }, []);

  const closePanel = useCallback(() => {
    setPanelOpen(false);
    setSelectedWord(null);
  }, []);

  const totalQuiz = quizQuestions.length;
  const currentQ = quizQuestions[quizIndex];
  const correctCount = quizResults.filter(Boolean).length;
  const pctCorrect = totalQuiz > 0 ? correctCount / totalQuiz : 0;
  const starCount = correctCount === 0 ? 0 : pctCorrect >= 1 ? 3 : pctCorrect >= 0.6 ? 2 : 1;

  const xpEarnedInQuiz =
    quizResults.reduce((sum, ok, i) => sum + (ok && quizQuestions[i] ? quizQuestions[i].xp : 0), 0) +
    (quizActive && currentQ && quizAnswer !== null && quizAnswer === currentQ.answerIndex ? currentQ.xp : 0);
  const irabPreview =
    currentQ && currentQ.explanation.length > 200 && !quizIrabExpanded
      ? `${currentQ.explanation.slice(0, 200)}…`
      : currentQ?.explanation ?? "";

  const handleQuizNext = () => {
    if (quizAnswer === null || !currentQ) return;
    const correct = quizAnswer === currentQ.answerIndex;
    setQuizResults((prev) => [...prev, correct]);
    if (quizIndex >= quizQuestions.length - 1) {
      setQuizActive(false);
      setHalaqaComplete(true);
    } else {
      setQuizIndex((i) => i + 1);
    }
    setQuizAnswer(null);
  };

  const resetToExplore = () => {
    setHalaqaComplete(false);
    setQuizActive(false);
    setQuizIndex(0);
    setQuizAnswer(null);
    setQuizResults([]);
    awardedRef.current = false;
    setDisplayXp(0);
  };

  const base = "/halaqa/" + surahSlug + "/" + ayahSlug;

  return (
    <main className="relative min-h-screen" style={{ background: "#07090F" }}>
      <style>{`
        @keyframes grammar-pulse-dot {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.15); }
        }
        @keyframes grammar-star-pop {
          0% { transform: scale(0); opacity: 0; }
          60% { transform: scale(1.2); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        .grammar-pulse-dot { animation: grammar-pulse-dot 1.4s ease-in-out infinite; }
        .grammar-star { animation: grammar-star-pop 0.45s ease-out forwards; }
      `}</style>
      <GeometricBackground />

      <div className="relative z-10 mx-auto max-w-[860px] px-4 py-6">
        {/* Persistent top bar */}
        <div className="mb-6 min-w-0 rounded-lg border-b border-gold/15 bg-[#0a0d14]/90 px-2 pb-0 pt-2">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <Link
              href="/district/nahw/fatihah"
              className="inline-flex min-h-[44px] items-center font-heading text-xs text-gold hover:opacity-80"
            >
              ← Back to Al-Fatihah
            </Link>
            <span className="text-xs text-parchment/50">
              {lesson.surahName} · Āyah {lesson.ayahNumber}
            </span>
          </div>
          <nav className="-mx-1 flex gap-1 overflow-x-auto whitespace-nowrap border-b border-gold/15 px-1 [-webkit-overflow-scrolling:touch] [scrollbar-width:thin]">
            <span className="inline-flex shrink-0 items-center px-3 py-3 font-heading text-[11px] text-parchment/40">
              📖 Tilawa
            </span>
            <span className="relative inline-flex shrink-0 items-center px-3 py-3 font-heading text-[11px] text-gold">
              ⚖️ Grammar
              <span
                className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-gold"
                style={{ height: 2 }}
              />
            </span>
            <Link
              href={`${base}/hadith`}
              className="inline-flex shrink-0 items-center px-3 py-3 font-heading text-[11px] text-parchment/40 transition-opacity hover:opacity-80"
            >
              📜 Hadith
            </Link>
            <Link
              href={`${base}/nuzul`}
              className="inline-flex shrink-0 items-center px-3 py-3 font-heading text-[11px] text-parchment/40 transition-opacity hover:opacity-80"
            >
              🕌 Nuzūl
            </Link>
            <Link
              href={`${base}/fawaid`}
              className="inline-flex shrink-0 items-center px-3 py-3 font-heading text-[11px] text-parchment/40 transition-opacity hover:opacity-80"
            >
              💡 Fawā&apos;id
            </Link>
          </nav>
        </div>

        {halaqaComplete ? (
          <section className="mx-auto max-w-[640px] space-y-8 py-8 text-center">
            <p className="break-words font-arabic text-[38px] font-normal text-gold md:text-[64px]" dir="rtl">
              أَحْسَنْتَ
            </p>
            <p className="font-heading text-sm text-parchment/60">You did well!</p>

            <div className="rounded-2xl border border-gold/20 bg-[rgba(255,255,255,0.03)] p-4 md:px-6 md:py-5">
              <p className="font-heading text-lg text-parchment">
                {correctCount} / {totalQuiz} correct
              </p>
              <div className="mt-4 flex justify-center gap-3 text-3xl">
                {[0, 1, 2].map((i) =>
                  i < starCount ? (
                    <span
                      key={i}
                      className="grammar-star inline-block text-gold"
                      style={{ animationDelay: `${i * 0.3}s` }}
                    >
                      ★
                    </span>
                  ) : (
                    <span key={i} className="inline-block text-parchment/20">
                      ★
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="rounded-xl border border-gold/25 bg-gold/10 p-4 md:px-6 md:py-4">
              <p className="font-heading text-3xl text-gold">+{displayXp} XP</p>
            </div>

            <div className="flex flex-col gap-3">
              <Link
                href={`${base}/hadith`}
                className="block w-full rounded-lg py-3 text-center font-heading text-sm font-semibold text-[#07090F]"
                style={{ background: "#C9922A" }}
              >
                📜 Continue to Hadith Halaqa →
              </Link>
              <button
                type="button"
                onClick={resetToExplore}
                className="w-full rounded-lg border-2 border-gold/50 py-3 font-heading text-sm text-gold hover:bg-gold/10"
              >
                ↩ Review Grammar
              </button>
              <Link
                href="/district/nahw/fatihah"
                className="block text-center font-heading text-sm text-gold/70 hover:text-gold"
              >
                ← Back to Al-Fatihah
              </Link>
            </div>
          </section>
        ) : quizActive && currentQ ? (
          <section className="mx-auto max-w-[660px] space-y-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-parchment/70">
                Question {quizIndex + 1} of {totalQuiz}
              </span>
              <span className="text-gold/80">{xpEarnedInQuiz} XP earned so far</span>
            </div>
            <div className="h-1 overflow-hidden rounded-full bg-[#0a0c12]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-gold to-gold-light transition-all"
                style={{ width: `${((quizIndex + (quizAnswer !== null ? 1 : 0)) / totalQuiz) * 100}%` }}
              />
            </div>

            <div
              className="overflow-hidden rounded-2xl border border-gold/20 p-4 md:px-7 md:py-7"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              <p className="break-words text-center font-arabic text-[38px] text-gold md:text-[52px]" dir="rtl">
                {currentQ.arabicDisplay}
              </p>
              <p className="mt-2 text-center font-body text-sm italic text-parchment/50">
                {currentQ.transliteration}
              </p>
              <p className="mt-6 text-center font-body text-base text-parchment/80">What type of word is this?</p>

              <div className="mt-6 space-y-3">
                {currentQ.options.map((opt, idx) => {
                  const isCorrect = idx === currentQ.answerIndex;
                  const isPicked = quizAnswer === idx;
                  let btnClass =
                    "w-full rounded-[10px] border border-gold/20 px-5 py-3.5 text-left font-heading text-[13px] text-parchment transition-colors ";
                  if (quizAnswer === null) {
                    btnClass += "bg-[#0f1420] hover:border-gold/40";
                  } else {
                    if (isCorrect) btnClass += "bg-[#15803d] text-white border-green-700";
                    else if (isPicked) btnClass += "bg-[#991b1b] text-white border-red-800";
                    else btnClass += "bg-[#0f1420] opacity-50";
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={quizAnswer !== null}
                      onClick={() => setQuizAnswer(idx)}
                      className={btnClass}
                    >
                      {quizAnswer !== null && isCorrect ? "✓ " : null}
                      {quizAnswer !== null && isPicked && !isCorrect ? "✗ " : null}
                      {opt}
                    </button>
                  );
                })}
              </div>

              {quizAnswer !== null ? (
                <div className="mt-6 space-y-4">
                  <div
                    className="border-l-[3px] border-gold pl-4"
                    style={{ background: "rgba(201,146,42,0.06)", padding: 16 }}
                  >
                    <p className={`font-heading text-sm font-bold ${quizAnswer === currentQ.answerIndex ? "text-green-400" : "text-red-400"}`}>
                      {quizAnswer === currentQ.answerIndex ? "✅ Correct!" : "❌ Not quite"}
                    </p>
                    <p className="mt-2 font-body text-[13px] leading-relaxed text-parchment/70">
                      {irabPreview}
                      {currentQ.explanation.length > 200 ? (
                        <button
                          type="button"
                          className="ml-1 text-gold underline"
                          onClick={() => setQuizIrabExpanded((e) => !e)}
                        >
                          {quizIrabExpanded ? "Show less" : "Expand"}
                        </button>
                      ) : null}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleQuizNext}
                    className="w-full rounded-lg py-3 font-heading text-sm font-semibold text-[#07090F]"
                    style={{ background: "#C9922A" }}
                  >
                    {quizIndex >= quizQuestions.length - 1 ? "See Results →" : "Next Question →"}
                  </button>
                </div>
              ) : null}
            </div>
          </section>
        ) : (
          <>
            {/* MODE A Explore */}
            <section
              className="mx-auto mb-8 max-w-[700px] overflow-hidden rounded-[18px] border p-4 text-center md:px-8 md:py-7"
              style={{
                background: "rgba(201,146,42,0.05)",
                borderColor: "rgba(201,146,42,0.25)",
              }}
            >
              <p className="font-heading text-[10px] tracking-[0.2em] text-gold/50">
                ĀYAH {lesson.ayahNumber} OF AL-FATIHAH
              </p>
              <p className="mt-4 break-words font-arabic text-[28px] font-normal leading-[2] text-gold md:text-[36px]" dir="rtl">
                {lesson.arabic}
              </p>
              <p className="mt-3 font-body text-[13px] italic text-parchment/55">{lesson.transliteration}</p>
              <p className="mt-3 font-body text-[15px] text-parchment/75">{lesson.translation}</p>
              <p className="mt-3 text-right font-body text-[10px] text-parchment/30">— {lesson.translationSource}</p>
            </section>

            <p className="mb-6 flex items-center justify-center gap-2 text-center font-body text-[13px] italic text-parchment/40">
              <span className="grammar-pulse-dot inline-block h-2 w-2 rounded-full bg-gold" />
              Tap each word to explore its grammar
            </p>

            <div className="mx-auto mb-4 flex min-w-0 max-w-[700px] flex-wrap justify-center gap-2.5">
              {lesson.words.map((word) => {
                const c = getWordColor(word.type);
                const selected = selectedWord?.arabic === word.arabic;
                return (
                  <button
                    key={word.arabic}
                    type="button"
                    onClick={() => handleWordClick(word)}
                    className="rounded-[10px] border-2 px-4 py-2.5 text-center transition-all duration-150"
                    style={{
                      background: selected ? `${c}33` : "rgba(255,255,255,0.04)",
                      borderColor: selected ? c : `${c}99`,
                      boxShadow: selected ? `0 0 12px ${c}66` : undefined,
                    }}
                  >
                    <span className="block font-arabic text-[22px] text-white" dir="rtl">
                      {word.arabic}
                    </span>
                    <span className="mt-0.5 block font-body text-[10px] text-parchment/40">{word.transliteration}</span>
                  </button>
                );
              })}
            </div>

            <div className="mx-auto mb-8 flex max-w-[700px] flex-wrap items-center justify-center gap-3 text-[11px] text-parchment/50">
              <span className="font-heading">Word Types:</span>
              {uniqueTypes.map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: getWordColor(t) }} />
                  {legendLabel(t)}
                </span>
              ))}
            </div>

            {panelOpen && selectedWord ? (
              <div
                className="relative z-50 mx-auto mb-6 max-w-[700px] rounded-[14px] border border-t-2 bg-[#0f1420] p-4 max-sm:fixed max-sm:bottom-0 max-sm:left-0 max-sm:right-0 max-sm:mx-0 max-sm:mb-0 max-sm:max-h-[70vh] max-sm:max-w-none max-sm:overflow-y-auto max-sm:overflow-x-hidden max-sm:rounded-b-none max-sm:rounded-t-[14px] max-sm:border-x-0 max-sm:border-b-0 sm:overflow-hidden sm:px-7 sm:py-6"
                style={{ borderTopColor: getWordColor(selectedWord.type) }}
              >
                <button
                  type="button"
                  onClick={closePanel}
                  className="absolute right-2 top-2 flex min-h-[44px] min-w-[44px] items-center justify-center font-heading text-lg text-parchment/50 hover:text-parchment md:right-4 md:top-4"
                  aria-label="Close"
                >
                  ×
                </button>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <p
                    className="break-words font-arabic text-[34px] font-normal leading-none md:text-[48px]"
                    style={{ color: getWordColor(selectedWord.type) }}
                    dir="rtl"
                  >
                    {selectedWord.arabic}
                  </p>
                  <div className="flex flex-1 flex-col items-center gap-2 sm:px-4">
                    <p className="font-body text-sm italic text-parchment/60">{selectedWord.transliteration}</p>
                  </div>
                  <span
                    className="shrink-0 rounded-full border px-3 py-1 font-heading text-[11px]"
                    style={{
                      background: `${getWordColor(selectedWord.type)}33`,
                      borderColor: `${getWordColor(selectedWord.type)}99`,
                    }}
                  >
                    {wordTypeLabel(selectedWord.type)}
                  </span>
                </div>
                <hr className="my-5 border-gold/15" />
                <div className="space-y-4">
                  <div>
                    <p className="font-heading text-[10px] tracking-widest text-gold/50">MEANING</p>
                    <p className="mt-1 font-body text-base text-parchment/80">{selectedWord.translation}</p>
                  </div>
                  {selectedWord.root ? (
                    <div>
                      <p className="font-heading text-[10px] tracking-widest text-gold/50">ROOT</p>
                      <p className="mt-1 font-arabic text-[22px] text-gold" dir="rtl">
                        {selectedWord.root}
                      </p>
                    </div>
                  ) : null}
                  <div>
                    <p className="font-heading text-[10px] tracking-widest text-gold/50">I&apos;RĀB</p>
                    <p className="mt-2 font-body text-sm leading-[1.8] text-parchment/70">{selectedWord.irab}</p>
                  </div>
                  {selectedWord.balaghaNote ? (
                    <div
                      className="border-l-[3px] py-1 pl-3"
                      style={{
                        background: "rgba(244,114,182,0.05)",
                        borderLeftColor: "rgba(244,114,182,0.4)",
                      }}
                    >
                      <p className="font-heading text-[10px] tracking-widest text-pink-400/70">✨ BALĀGHA NOTE</p>
                      <p className="mt-2 font-body text-[13px] italic text-parchment/65">{selectedWord.balaghaNote}</p>
                    </div>
                  ) : null}
                </div>
              </div>
            ) : null}

            {!allWordsTapped ? (
              <div className="mx-auto max-w-[700px] space-y-3">
                <p className="text-center font-body text-sm text-parchment/45">
                  Explore all {lesson.words.length} words to unlock the quiz
                </p>
                <p className="text-center font-heading text-xs text-parchment/40">
                  {tappedArabic.size} / {lesson.words.length} words explored
                </p>
                <div className="h-1.5 overflow-hidden rounded-full bg-[#0a0c12]">
                  <div
                    className="h-full rounded-full bg-gold/60 transition-all"
                    style={{
                      width: `${lesson.words.length ? (tappedArabic.size / lesson.words.length) * 100 : 0}%`,
                    }}
                  />
                </div>
                <button
                  type="button"
                  disabled
                  className="mx-auto block w-full max-w-[700px] cursor-not-allowed rounded-lg bg-parchment/10 py-3 font-heading text-sm text-parchment/35"
                >
                  Begin Grammar Quiz →
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setQuizActive(true);
                  setPanelOpen(false);
                  setSelectedWord(null);
                }}
                className="mx-auto block w-full max-w-[700px] rounded-lg py-3 font-heading text-sm font-semibold text-[#07090F]"
                style={{ background: "#C9922A" }}
              >
                Begin Grammar Quiz →
              </button>
            )}
          </>
        )}
      </div>
    </main>
  );
}
