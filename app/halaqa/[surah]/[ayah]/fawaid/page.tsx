"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "next/navigation";
import AL_FATIHAH from "@/data/al-fatihah";
import type { AyahLesson, Faida } from "@/data/types";
import GeometricBackground from "@/components/shared/GeometricBackground";
import { useGameStore } from "@/store/useGameStore";

export default function FawaidPage() {
  const params = useParams<{ surah: string; ayah: string }>();
  const surahSlug = typeof params.surah === "string" ? params.surah : params.surah?.[0] ?? "1";
  const ayahSlug = typeof params.ayah === "string" ? params.ayah : params.ayah?.[0] ?? "1";

  const lesson =
    AL_FATIHAH.find((a: AyahLesson) => a.ayahNumber === Number(ayahSlug)) ?? AL_FATIHAH[0];

  const completedHalaqas = useGameStore((s) => s.completedHalaqas);
  const addXP = useGameStore((s) => s.addXP);
  const completeHalaqa = useGameStore((s) => s.completeHalaqa);

  const [actionChecked, setActionChecked] = useState<boolean[]>(() =>
    Array(lesson.fawaid.length).fill(false)
  );
  const [halaqaComplete, setHalaqaComplete] = useState(false);
  const [displayXp, setDisplayXp] = useState(0);
  const completionFired = useRef(false);

  useEffect(() => {
    setActionChecked(Array(lesson.fawaid.length).fill(false));
  }, [lesson.ayahNumber, lesson.fawaid.length]);

  const nuzulDone = completedHalaqas.includes(`${surahSlug}-${ayahSlug}-nuzul`);
  const base = `/halaqa/${surahSlug}/${ayahSlug}`;

  const totalActions = lesson.fawaid.length;
  const allActionsChecked =
    totalActions > 0 && actionChecked.length >= totalActions && actionChecked.every(Boolean);
  const checkedCount = actionChecked.filter(Boolean).length;
  const remaining = totalActions - checkedCount;
  const progressPct = totalActions > 0 ? (checkedCount / totalActions) * 100 : 0;

  const grammarId = `${surahSlug}-${ayahSlug}-grammar`;
  const hadithId = `${surahSlug}-${ayahSlug}-hadith`;
  const nuzulId = `${surahSlug}-${ayahSlug}-nuzul`;
  const fawaidId = `${surahSlug}-${ayahSlug}-fawaid`;

  const phases = useMemo(
    () => [
      { key: "grammar", label: "Grammar Halaqa", id: grammarId },
      { key: "hadith", label: "Hadith Halaqa", id: hadithId },
      { key: "nuzul", label: "Nuzūl Halaqa", id: nuzulId },
      { key: "fawaid", label: "Fawā'id Halaqa", id: fawaidId },
    ],
    [grammarId, hadithId, nuzulId, fawaidId]
  );

  const phaseDone = (id: string, key: string) =>
    completedHalaqas.includes(id) || (halaqaComplete && key === "fawaid");

  const allPhasesComplete = phases.every((p) => phaseDone(p.id, p.key));
  const totalAyahXp = lesson.xpGrammar + lesson.xpHadith + lesson.xpNuzul + lesson.xpFawaid;

  useEffect(() => {
    if (!halaqaComplete) return;
    let frame = 0;
    const total = lesson.xpFawaid;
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
  }, [halaqaComplete, lesson.xpFawaid]);

  useEffect(() => {
    if (!halaqaComplete || completionFired.current) return;
    completionFired.current = true;
    addXP(lesson.xpFawaid);
    completeHalaqa(fawaidId);
  }, [halaqaComplete, lesson.xpFawaid, fawaidId, addXP, completeHalaqa]);

  const reviewLessons = () => {
    setHalaqaComplete(false);
    setActionChecked(Array(lesson.fawaid.length).fill(false));
    completionFired.current = false;
    setDisplayXp(0);
  };

  const toggleAction = (i: number) => {
    setActionChecked((prev) => {
      const next = [...prev];
      if (i < 0 || i >= next.length) return prev;
      next[i] = !next[i];
      return next;
    });
  };

  const nextAyahGrammar = `/halaqa/${surahSlug}/${lesson.ayahNumber + 1}/grammar`;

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
            <span className="relative inline-flex shrink-0 items-center px-3 py-3 font-heading text-[11px] text-gold">
              💡 Fawā&apos;id
              <span className="absolute bottom-0 left-2 right-2 rounded-full bg-gold" style={{ height: 2 }} />
            </span>
          </nav>
        </div>

        {!nuzulDone ? (
          <div className="mb-6 rounded-lg border border-amber-600/40 bg-amber-400/90 px-4 py-3 text-[13px] leading-snug text-[#1a1206]">
            <p>⚠️ Tip: Complete the Nuzūl Halaqa first to understand the context of these lessons.</p>
            <Link href={`${base}/nuzul`} className="mt-2 inline-block font-heading text-xs font-semibold underline">
              Go to Nuzūl →
            </Link>
          </div>
        ) : null}

        {halaqaComplete ? (
          <section className="mx-auto max-w-[640px] space-y-8 py-10 text-center">
            <p className="break-words font-arabic text-[38px] font-normal text-gold md:text-[52px]" dir="rtl">
              جَزَاكَ اللَّهُ خَيْرًا
            </p>
            <p className="font-heading text-xs text-parchment/50">May Allah reward you with good</p>

            <div className="rounded-xl border border-gold/25 bg-gold/10 p-4 md:px-6 md:py-5">
              <p className="font-heading text-4xl text-gold">+{displayXp} XP</p>
              <p className="mt-2 font-heading text-xs tracking-wide text-parchment/60">Fawā&apos;id Halaqa Complete</p>
            </div>

            <div
              className="mx-auto max-w-[560px] overflow-hidden rounded-2xl border border-gold/20 p-4 text-left md:px-6 md:py-6"
              style={{ background: "rgba(201,146,42,0.05)" }}
            >
              <p className="text-center font-heading text-[10px] tracking-[0.2em] text-gold/50">
                ĀYAH {lesson.ayahNumber} — HALAQA STATUS
              </p>
              <ul className="mt-5 space-y-3">
                {phases.map((p) => {
                  const done = phaseDone(p.id, p.key);
                  return (
                    <li key={p.key} className="flex items-center justify-between font-heading text-sm">
                      <span className="text-parchment/80">{p.label}</span>
                      <span className={done ? "text-emerald-400" : "text-parchment/35"}>
                        {done ? "✅ Complete" : "○ Pending"}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {allPhasesComplete ? (
                <div className="mt-6 border-t border-gold/15 pt-6 text-center">
                  <p className="font-arabic text-[22px] text-gold" dir="rtl">
                    Āyah {lesson.ayahNumber} Fully Mastered
                  </p>
                  <p className="mt-2 font-body text-sm text-parchment/50">{totalAyahXp} XP earned</p>
                </div>
              ) : null}
            </div>

            <div className="flex flex-col gap-3 pt-4">
              {lesson.ayahNumber < 7 ? (
                <Link
                  href={nextAyahGrammar}
                  className="block w-full rounded-lg py-3 text-center font-heading text-sm font-semibold text-[#07090F]"
                  style={{ background: "#C9922A" }}
                >
                  → Next Āyah: Āyah {lesson.ayahNumber + 1}
                </Link>
              ) : (
                <Link
                  href="/district/nahw/fatihah"
                  className="block w-full rounded-lg py-3 text-center font-heading text-sm font-semibold text-[#07090F]"
                  style={{ background: "#C9922A" }}
                >
                  ✓ Al-Fatihah Complete — Return to District
                </Link>
              )}
              <button
                type="button"
                onClick={reviewLessons}
                className="w-full rounded-lg border-2 border-gold/50 py-3 font-heading text-sm text-gold hover:bg-gold/10"
              >
                ↩ Review Lessons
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
              <p className="font-heading text-[10px] tracking-[0.25em] text-gold/50">FAWĀ&apos;ID HALAQA</p>
              <h1 className="mt-3 break-words font-arabic text-[28px] font-normal text-gold md:text-[36px]" dir="rtl">
                حَلْقَةُ الْفَوَائِد
              </h1>
              <p className="mt-3 font-body text-[14px] italic text-parchment/60">
                Practical lessons and benefits from this āyah
              </p>
            </header>

            <section
              className="mx-auto mb-8 max-w-[680px] overflow-hidden rounded-xl border border-emerald-500/20 p-4 text-center md:px-5 md:py-4"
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

            <section
              className="mx-auto mb-8 max-w-[680px] overflow-hidden rounded-[14px] border border-emerald-400/20 p-4 md:py-5 md:pl-6 md:pr-6"
              style={{
                background: "rgba(52,211,153,0.05)",
                borderLeftWidth: 4,
                borderLeftColor: "#34d399",
              }}
            >
              <p className="font-heading text-[10px] tracking-widest text-emerald-400/70">THE PURPOSE OF THIS HALAQA</p>
              <p className="mt-3 font-body text-[14px] leading-[1.8] text-parchment/70">
                Ilm (knowledge) without amal (action) is incomplete. Every āyah of the Quran carries practical lessons —
                fawā&apos;id — that the scholars have extracted. Read each lesson, then commit to its action point today.
              </p>
              <p className="mt-4 font-body text-xs italic text-parchment/45">
                &quot;Knowledge is not what is memorised — knowledge is what benefits.&quot;
                <br />
                — Imam al-Shafi&apos;i (attributed)
              </p>
            </section>

            <p
              className="mb-6 text-center font-heading text-[11px] tracking-[0.12em] text-gold/50"
              style={{ letterSpacing: "0.12em" }}
            >
              {lesson.fawaid.length} LESSONS FROM THIS ĀYAH
            </p>

            <div>
              {lesson.fawaid.map((faida: Faida, i: number) => {
                const checked = actionChecked[i] ?? false;
                return (
                  <article
                    key={i}
                    className="mb-4 rounded-[14px] border border-emerald-500/15 p-4 md:p-6"
                    style={{
                      background: checked ? "rgba(201,146,42,0.05)" : "rgba(255,255,255,0.02)",
                      borderLeftWidth: 4,
                      borderLeftColor: checked ? "#C9922A" : "#34d399",
                    }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex min-w-0 flex-1 flex-wrap items-start gap-3">
                        <div
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border font-heading text-[10px] text-emerald-200"
                          style={{
                            background: "rgba(52,211,153,0.15)",
                            borderColor: "rgba(52,211,153,0.4)",
                          }}
                        >
                          {i + 1}
                        </div>
                        <div className="min-w-0">
                          <p className="font-heading text-[11px] text-emerald-300/90">Lesson {i + 1}</p>
                          <p className="mt-1 font-heading text-[15px] font-medium text-parchment/90">{faida.title}</p>
                        </div>
                      </div>
                      {faida.scholar ? (
                        <span
                          className="shrink-0 rounded-full border border-gold/20 px-3 py-1 font-arabic text-[13px] text-gold/70"
                          style={{ background: "rgba(201,146,42,0.08)" }}
                          dir="rtl"
                        >
                          — {faida.scholar}
                        </span>
                      ) : null}
                    </div>

                    <p className="mt-4 font-body text-[15px] leading-[1.9] text-parchment/80">{faida.body}</p>

                    {faida.source ? (
                      <div className="mt-3">
                        <p className="font-heading text-[10px] tracking-widest text-gold/40">SOURCE</p>
                        <p className="mt-1 font-body text-[11px] italic text-parchment/45">{faida.source}</p>
                      </div>
                    ) : null}

                    <hr className="my-4 border-gold/10" />

                    <div
                      className="rounded-[10px] border border-gold/25 px-[18px] py-4"
                      style={{ background: "rgba(201,146,42,0.06)" }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-heading text-[11px] tracking-wide text-gold">🎯 ACTION POINT</p>
                        <button
                          type="button"
                          onClick={() => toggleAction(i)}
                          className={`font-heading text-xs ${
                            checked ? "text-emerald-400" : "rounded border border-gold/50 px-2 py-1 text-gold/60 hover:bg-gold/10"
                          }`}
                        >
                          {checked ? "✅ Done" : "○ Mark as done"}
                        </button>
                      </div>
                      <p className="mt-2 font-body text-[14px] leading-[1.7] text-parchment/75">{faida.actionPoint}</p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div
              className="mx-auto mt-8 max-w-[680px] overflow-hidden rounded-[14px] border border-white/[0.07] p-4 md:p-5"
              style={{ background: "rgba(255,255,255,0.02)" }}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-heading text-[10px] tracking-widest text-gold/50">ACTION POINTS</span>
                <span className="font-heading text-[11px] text-gold/70">
                  {checkedCount} / {totalActions} completed
                </span>
              </div>
              <div className="h-[6px] overflow-hidden rounded-full bg-[#0a0c12]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-gold via-gold-light to-gold transition-[width] duration-[400ms] ease-out"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              {allActionsChecked ? (
                <p className="mt-3 text-center font-body text-[13px] text-emerald-400" dir="rtl">
                  مَاشَاءَ اللَّه — All action points committed to
                </p>
              ) : null}
            </div>

            <div className="mx-auto mt-6 max-w-[680px]">
              {!allActionsChecked ? (
                <>
                  <button
                    type="button"
                    disabled
                    className="w-full cursor-not-allowed rounded-lg bg-parchment/10 py-3 font-heading text-sm text-parchment/35"
                  >
                    Complete all action points to finish
                  </button>
                  <p className="mt-2 text-center font-body text-[11px] text-parchment/40">
                    {remaining} action point(s) remaining
                  </p>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setHalaqaComplete(true)}
                  className="w-full rounded-lg py-3 font-heading text-sm font-semibold text-[#07090F]"
                  style={{ background: "#C9922A" }}
                >
                  ✓ Complete this Halaqa
                </button>
              )}
              {!allActionsChecked ? (
                <button
                  type="button"
                  onClick={() => setHalaqaComplete(true)}
                  className="mx-auto mt-3 block w-full text-center font-body text-[10px] text-parchment/25 hover:text-parchment/40"
                >
                  or skip and complete anyway →
                </button>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
