"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import AL_FATIHAH from "@/data/al-fatihah";
import type { AyahLesson, RelatedHadith } from "@/data/types";
import GeometricBackground from "@/components/shared/GeometricBackground";
import { useGameStore } from "@/store/useGameStore";

const GRADE = {
  sahih: { border: "#22c55e", bg: "rgba(34,197,94,0.2)", borderSoft: "rgba(34,197,94,0.5)", text: "#22c55e", label: "SAHIH صَحِيح" },
  hasan: { border: "#f59e0b", bg: "rgba(245,158,11,0.2)", borderSoft: "rgba(245,158,11,0.5)", text: "#f59e0b", label: "HASAN حَسَن" },
  daif: { border: "#ef4444", bg: "rgba(239,68,68,0.2)", borderSoft: "rgba(239,68,68,0.5)", text: "#ef4444", label: "DA'IF ضَعِيف ⚠️" },
} as const;

function arabicPreview(arabic: string, max = 60) {
  const t = arabic.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  return `${t.slice(0, max)}…`;
}

export default function HadithPage() {
  const params = useParams<{ surah: string; ayah: string }>();
  const surahSlug = typeof params.surah === "string" ? params.surah : params.surah?.[0] ?? "1";
  const ayahSlug = typeof params.ayah === "string" ? params.ayah : params.ayah?.[0] ?? "1";

  const lesson =
    AL_FATIHAH.find((a: AyahLesson) => a.ayahNumber === Number(ayahSlug)) ?? AL_FATIHAH[0];

  const completedHalaqas = useGameStore((s) => s.completedHalaqas);
  const addXP = useGameStore((s) => s.addXP);
  const completeHalaqa = useGameStore((s) => s.completeHalaqa);

  const [expandedHadith, setExpandedHadith] = useState<number | null>(null);
  const [reflectionDone, setReflectionDone] = useState(false);
  const [halaqaComplete, setHalaqaComplete] = useState(false);
  const [displayXp, setDisplayXp] = useState(0);
  const completionFired = useRef(false);

  const grammarDone = completedHalaqas.includes(`${surahSlug}-${ayahSlug}-grammar`);
  const base = `/halaqa/${surahSlug}/${ayahSlug}`;

  useEffect(() => {
    if (!halaqaComplete) return;
    let frame = 0;
    const total = lesson.xpHadith;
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
  }, [halaqaComplete, lesson.xpHadith]);

  useEffect(() => {
    if (!halaqaComplete || completionFired.current) return;
    completionFired.current = true;
    addXP(lesson.xpHadith);
    completeHalaqa(`${surahSlug}-${ayahSlug}-hadith`);
  }, [halaqaComplete, lesson.xpHadith, surahSlug, ayahSlug, addXP, completeHalaqa]);

  const reviewHadiths = () => {
    setHalaqaComplete(false);
    setReflectionDone(false);
    completionFired.current = false;
    setDisplayXp(0);
  };

  return (
    <main className="relative min-h-screen" style={{ background: "#07090F" }}>
      <GeometricBackground />

      <div className="relative z-10 mx-auto max-w-[860px] px-4 py-6">
        <div className="mb-4 min-w-0 rounded-lg border-b border-gold/15 bg-[#0a0d14]/90 px-2 pb-0 pt-2">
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
            <Link
              href={`${base}/grammar`}
              className="inline-flex shrink-0 items-center px-3 py-3 font-heading text-[11px] text-parchment/40 transition-opacity hover:opacity-80"
            >
              ⚖️ Grammar
            </Link>
            <span className="relative inline-flex shrink-0 items-center px-3 py-3 font-heading text-[11px] text-gold">
              📜 Hadith
              <span className="absolute bottom-0 left-2 right-2 rounded-full bg-gold" style={{ height: 2 }} />
            </span>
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

        {!grammarDone ? (
          <div className="mb-6 rounded-lg border border-amber-600/40 bg-amber-400/90 px-4 py-3 text-[13px] leading-snug text-[#1a1206]">
            <p>
              ⚠️ Tip: Complete the Grammar Halaqa first to get the most from this hadith study.
            </p>
            <Link
              href={`${base}/grammar`}
              className="mt-2 inline-flex min-h-[44px] items-center font-heading text-xs font-semibold underline"
            >
              Go to Grammar →
            </Link>
          </div>
        ) : null}

        {halaqaComplete ? (
          <section className="mx-auto max-w-[640px] space-y-8 py-10 text-center">
            <p className="break-words font-arabic text-[38px] font-normal text-gold md:text-[56px]" dir="rtl">
              بَارَكَ اللَّهُ فِيكَ
            </p>
            <p className="font-heading text-[13px] text-parchment/50">May Allah bless you</p>
            <div className="rounded-xl border border-gold/25 bg-gold/10 p-4 md:px-6 md:py-5">
              <p className="font-heading text-4xl text-gold">+{displayXp} XP</p>
              <p className="mt-2 font-heading text-xs tracking-wide text-parchment/60">Hadith Halaqa Complete</p>
            </div>
            <p className="font-body text-sm text-parchment/40">
              {lesson.hadiths.length} narrations studied · All sources verified
            </p>
            <div className="flex flex-col gap-3 pt-4">
              <Link
                href={`${base}/nuzul`}
                className="block w-full rounded-lg py-3 text-center font-heading text-sm font-semibold text-[#07090F]"
                style={{ background: "#C9922A" }}
              >
                🕌 Continue to Nuzūl Halaqa →
              </Link>
              <button
                type="button"
                onClick={reviewHadiths}
                className="w-full rounded-lg border-2 border-gold/50 py-3 font-heading text-sm text-gold hover:bg-gold/10"
              >
                ↩ Review Hadiths
              </button>
              <Link
                href="/district/nahw/fatihah"
                className="block text-center font-heading text-sm text-gold/70 hover:text-gold"
              >
                ← Back to Al-Fatihah
              </Link>
            </div>
          </section>
        ) : (
          <div className="mx-auto max-w-[760px] pb-20">
            <header className="mb-8 text-center">
              <p className="font-heading text-[10px] tracking-[0.25em] text-gold/50">HADITH HALAQA</p>
              <h1 className="mt-3 break-words font-arabic text-[28px] font-normal text-gold md:text-[36px]" dir="rtl">
                حَلْقَةُ الْحَدِيث
              </h1>
              <p className="mt-3 font-body text-[14px] italic text-parchment/60">
                The narrations of the Prophet ﷺ related to this āyah
              </p>
            </header>

            <section
              className="mx-auto mb-8 max-w-[680px] overflow-hidden rounded-xl border p-4 text-center md:px-5 md:py-4"
              style={{
                background: "rgba(201,146,42,0.04)",
                borderColor: "rgba(201,146,42,0.15)",
              }}
            >
              <p className="break-words font-arabic text-[26px] font-normal text-gold" dir="rtl">
                {lesson.arabic}
              </p>
              <p className="mt-2 font-body text-[13px] text-parchment/65">{lesson.translation}</p>
            </section>

            <p
              className="mb-6 text-center font-heading text-[11px] tracking-[0.2em] text-gold/50"
              style={{ letterSpacing: "0.12em" }}
            >
              {lesson.hadiths.length} AUTHENTICATED NARRATIONS FOR THIS ĀYAH
            </p>

            <div className="space-y-4">
              {lesson.hadiths.map((hadith: RelatedHadith, index: number) => {
                const g = GRADE[hadith.grade];
                const expanded = expandedHadith === index;
                return (
                  <article
                    key={index}
                    className="rounded-[14px] border border-[rgba(201,146,42,0.15)] p-4 md:p-6"
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      borderLeftWidth: 4,
                      borderLeftColor: g.border,
                    }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <span
                          className="inline-block rounded-full border px-3 py-1 font-heading text-[10px] font-semibold tracking-wide"
                          style={{
                            background: g.bg,
                            borderColor: g.borderSoft,
                            color: g.text,
                          }}
                        >
                          {g.label}
                        </span>
                        <p className="mt-2 font-body text-xs text-parchment/50">{hadith.source}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setExpandedHadith(expanded ? null : index)}
                        className="inline-flex min-h-[44px] shrink-0 items-center rounded border border-gold/40 px-3 py-1.5 font-heading text-xs text-gold hover:bg-gold/10"
                      >
                        {expanded ? "▲ Close" : "▼ Read"}
                      </button>
                    </div>

                    {!expanded ? (
                      <p className="mt-3 font-arabic text-[20px] text-gold" dir="rtl">
                        {arabicPreview(hadith.arabic)}
                      </p>
                    ) : null}

                    {hadith.grade === "daif" ? (
                      <div
                        className="mt-3 rounded-lg py-2.5 pl-3.5 pr-3 text-xs leading-relaxed"
                        style={{
                          background: "rgba(239,68,68,0.08)",
                          borderLeft: "3px solid #ef4444",
                          color: "#fca5a5",
                        }}
                      >
                        ⚠️ This narration has been graded as weak (Da&apos;if) by hadith scholars. It is included here
                        for awareness only. Do not use it as evidence for religious rulings.
                      </div>
                    ) : null}

                    {expanded ? (
                      <div className="mt-5 space-y-5">
                        <div
                          className="rounded-[10px] border px-5 py-4"
                          style={{
                            background: "rgba(201,146,42,0.04)",
                            borderColor: "rgba(201,146,42,0.12)",
                          }}
                        >
                          <p className="break-words font-arabic text-[24px] font-normal leading-[2] text-gold" dir="rtl">
                            {hadith.arabic}
                          </p>
                        </div>

                        <div>
                          <p className="font-heading text-[10px] tracking-widest text-gold/50">TRANSLATION</p>
                          <p className="mt-2 font-body text-[15px] leading-[1.8] text-parchment/80">{hadith.translation}</p>
                        </div>

                        <div
                          className="grid grid-cols-1 gap-4 rounded-[10px] border border-white/[0.06] p-3.5 md:grid-cols-3"
                          style={{ background: "rgba(255,255,255,0.02)" }}
                        >
                          <div>
                            <p className="font-heading text-[10px] text-gold/40">SOURCE</p>
                            <p className="mt-1 font-body text-[13px] text-parchment/70">{hadith.source}</p>
                          </div>
                          <div>
                            <p className="font-heading text-[10px] text-gold/40">REFERENCE</p>
                            <p className="mt-1 font-body text-[13px] text-parchment/70">{hadith.bookNumber}</p>
                          </div>
                          <div>
                            <p className="font-heading text-[10px] text-gold/40">NARRATOR</p>
                            <p className="mt-1 font-body text-[13px] text-parchment/70">{hadith.narratorChain}</p>
                          </div>
                        </div>

                        {hadith.gradeNote ? (
                          <div
                            className="rounded-lg border-l-[3px] py-3 pl-4 pr-3"
                            style={{
                              background: "rgba(201,146,42,0.04)",
                              borderLeftColor: "rgba(201, 146, 42, 0.3)",
                            }}
                          >
                            <p className="font-heading text-[10px] text-gold/40">AUTHENTICITY NOTE</p>
                            <p className="mt-2 font-body text-xs italic leading-[1.7] text-parchment/55">
                              {hadith.gradeNote}
                            </p>
                          </div>
                        ) : null}

                        <div
                          className="rounded-lg border-l-[3px] py-3 pl-4 pr-3"
                          style={{
                            background: "rgba(45,212,191,0.05)",
                            borderLeftColor: "rgba(45, 212, 191, 0.4)",
                          }}
                        >
                          <p className="font-heading text-[10px] text-teal-400/80">WHY THIS HADITH?</p>
                          <p className="mt-2 font-body text-[13px] leading-[1.7] text-parchment/70">{hadith.connection}</p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setExpandedHadith(null)}
                          className="w-full pt-2 text-center font-heading text-xs text-gold/60 hover:text-gold"
                        >
                          ▲ Collapse
                        </button>
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>

            <section
              className="mx-auto mt-10 max-w-[680px] overflow-hidden rounded-2xl border border-gold/20 p-4 text-center md:px-6 md:py-6"
              style={{ background: "rgba(201,146,42,0.04)" }}
            >
              <p className="break-words font-arabic text-[26px] font-normal text-gold" dir="rtl">
                تَأَمَّل
              </p>
              <p className="mt-2 font-heading text-xs tracking-[0.2em] text-parchment/50">REFLECTION</p>
              <p className="mx-auto mt-4 max-w-lg font-body text-base leading-[1.8] text-parchment/80">
                Having read the narrations of the Prophet ﷺ related to this āyah — what is one thing you will act on from
                what you have learned?
              </p>

              {!reflectionDone ? (
                <button
                  type="button"
                  onClick={() => setReflectionDone(true)}
                  className="mx-auto mt-6 block w-full max-w-md rounded-lg py-3 font-heading text-sm font-semibold text-[#07090F]"
                  style={{ background: "#C9922A" }}
                >
                  I have reflected ✓
                </button>
              ) : (
                <div className="mt-6 space-y-4">
                  <p className="font-arabic text-[20px] text-[#22c55e]" dir="rtl">
                    جَزَاكَ اللَّهُ خَيْرًا — May Allah reward you
                  </p>
                  <button
                    type="button"
                    onClick={() => setHalaqaComplete(true)}
                    className="block w-full rounded-lg py-3 font-heading text-sm font-semibold text-[#07090F]"
                    style={{ background: "#C9922A" }}
                  >
                    Complete this Halaqa →
                  </button>
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
