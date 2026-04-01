"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import AL_FATIHAH from "@/data/al-fatihah";
import type { AsbabNuzul, AyahLesson } from "@/data/types";
import GeometricBackground from "@/components/shared/GeometricBackground";
import { useGameStore } from "@/store/useGameStore";

export default function NuzulPage() {
  const params = useParams<{ surah: string; ayah: string }>();
  const surahSlug = typeof params.surah === "string" ? params.surah : params.surah?.[0] ?? "1";
  const ayahSlug = typeof params.ayah === "string" ? params.ayah : params.ayah?.[0] ?? "1";

  const lesson =
    AL_FATIHAH.find((a: AyahLesson) => a.ayahNumber === Number(ayahSlug)) ?? AL_FATIHAH[0];

  const completedHalaqas = useGameStore((s) => s.completedHalaqas);
  const addXP = useGameStore((s) => s.addXP);
  const completeHalaqa = useGameStore((s) => s.completeHalaqa);

  const [expandedNuzul, setExpandedNuzul] = useState<number | null>(null);
  const [reflectionDone, setReflectionDone] = useState(false);
  const [halaqaComplete, setHalaqaComplete] = useState(false);
  const [displayXp, setDisplayXp] = useState(0);
  const completionFired = useRef(false);

  const hadithDone = completedHalaqas.includes(`${surahSlug}-${ayahSlug}-hadith`);
  const base = `/halaqa/${surahSlug}/${ayahSlug}`;

  useEffect(() => {
    if (!halaqaComplete) return;
    let frame = 0;
    const total = lesson.xpNuzul;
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
  }, [halaqaComplete, lesson.xpNuzul]);

  useEffect(() => {
    if (!halaqaComplete || completionFired.current) return;
    completionFired.current = true;
    addXP(lesson.xpNuzul);
    completeHalaqa(`${surahSlug}-${ayahSlug}-nuzul`);
  }, [halaqaComplete, lesson.xpNuzul, surahSlug, ayahSlug, addXP, completeHalaqa]);

  const reviewOccasions = () => {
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
            <Link
              href={`${base}/hadith`}
              className="inline-flex shrink-0 items-center px-3 py-3 font-heading text-[11px] text-parchment/40 transition-opacity hover:opacity-80"
            >
              📜 Hadith
            </Link>
            <span className="relative inline-flex shrink-0 items-center px-3 py-3 font-heading text-[11px] text-gold">
              🕌 Nuzūl
              <span className="absolute bottom-0 left-2 right-2 rounded-full bg-gold" style={{ height: 2 }} />
            </span>
            <Link
              href={`${base}/fawaid`}
              className="inline-flex shrink-0 items-center px-3 py-3 font-heading text-[11px] text-parchment/40 transition-opacity hover:opacity-80"
            >
              💡 Fawā&apos;id
            </Link>
          </nav>
        </div>

        {!hadithDone ? (
          <div className="mb-6 rounded-lg border border-amber-600/40 bg-amber-400/90 px-4 py-3 text-[13px] leading-snug text-[#1a1206]">
            <p>⚠️ Tip: Complete the Hadith Halaqa first for the full context of this revelation.</p>
            <Link
              href={`${base}/hadith`}
              className="mt-2 inline-flex min-h-[44px] items-center font-heading text-xs font-semibold underline"
            >
              Go to Hadith →
            </Link>
          </div>
        ) : null}

        {halaqaComplete ? (
          <section className="mx-auto max-w-[640px] space-y-8 py-10 text-center">
            <p className="break-words font-arabic text-[38px] font-normal text-gold md:text-[56px]" dir="rtl">
              مَاشَاءَ اللَّه
            </p>
            <p className="font-heading text-[13px] text-parchment/50">What Allah wills — well done</p>
            <div className="rounded-xl border border-gold/25 bg-gold/10 p-4 md:px-6 md:py-5">
              <p className="font-heading text-4xl text-gold">+{displayXp} XP</p>
              <p className="mt-2 font-heading text-xs tracking-wide text-parchment/60">Nuzūl Halaqa Complete</p>
            </div>
            <p className="font-body text-sm text-parchment/40">
              {lesson.asbabNuzul.length} occasion(s) of revelation studied
            </p>
            <div className="flex flex-col gap-3 pt-4">
              <Link
                href={`${base}/fawaid`}
                className="block w-full rounded-lg py-3 text-center font-heading text-sm font-semibold text-[#07090F]"
                style={{ background: "#C9922A" }}
              >
                💡 Continue to Fawā&apos;id Halaqa →
              </Link>
              <button
                type="button"
                onClick={reviewOccasions}
                className="w-full rounded-lg border-2 border-gold/50 py-3 font-heading text-sm text-gold hover:bg-gold/10"
              >
                ↩ Review Occasions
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
              <p className="font-heading text-[10px] tracking-[0.25em] text-gold/50">NUZŪL HALAQA</p>
              <h1 className="mt-3 break-words font-arabic text-[28px] font-normal text-gold md:text-[36px]" dir="rtl">
                أَسْبَابُ النُّزُول
              </h1>
              <p className="mt-3 font-body text-[14px] italic text-parchment/60">
                The occasions and context of this āyah&apos;s revelation
              </p>
            </header>

            <section
              className="mx-auto mb-8 max-w-[680px] overflow-hidden rounded-[14px] border border-[rgba(167,139,250,0.2)] p-4 md:py-5 md:pl-6 md:pr-6"
              style={{
                background: "rgba(167,139,250,0.05)",
                borderLeftWidth: 4,
                borderLeftColor: "#a78bfa",
              }}
            >
              <p className="font-heading text-[10px] tracking-widest text-violet-300/70">WHY THIS MATTERS</p>
              <p className="mt-3 font-body text-[14px] leading-[1.8] text-parchment/70">
                Understanding WHY an āyah was revealed — its Asbāb al-Nuzūl — is one of the essential sciences of the
                Quran. It illuminates the context Allah chose for His words, and helps us apply them correctly today.
              </p>
              <p className="mt-4 font-body text-[11px] italic text-parchment/40">
                Primary source: Al-Wahidi, Asbāb al-Nuzūl; Al-Suyuti, Al-Itqān fi Ulūm al-Qurān
              </p>
            </section>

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
              className="mb-6 text-center font-heading text-[11px] tracking-[0.15em] text-gold/50"
              style={{ letterSpacing: "0.12em" }}
            >
              {lesson.asbabNuzul.length} RECORDED OCCASION(S) OF REVELATION
            </p>

            <div className="space-y-4">
              {lesson.asbabNuzul.map((nuzul: AsbabNuzul, index: number) => {
                const expanded = expandedNuzul === index;
                return (
                  <article
                    key={index}
                    className="rounded-[14px] border border-[rgba(167,139,250,0.2)] p-4 md:p-6"
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      borderLeftWidth: 4,
                      borderLeftColor: "#a78bfa",
                    }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex min-w-0 flex-1 flex-wrap items-start gap-3">
                        <div
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border font-heading text-[11px] text-violet-200"
                          style={{
                            background: "rgba(167,139,250,0.2)",
                            borderColor: "rgba(167,139,250,0.5)",
                          }}
                        >
                          {index + 1}
                        </div>
                        <div className="min-w-0">
                          <p className="font-heading text-[11px] text-violet-300/90">Occasion {index + 1}</p>
                          <p className="mt-1 font-heading text-sm text-parchment/80">{nuzul.occasion}</p>
                        </div>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-2">
                        {nuzul.isAuthenticated ? (
                          <span
                            className="rounded-full border border-green-500/40 px-2 py-0.5 font-heading text-[10px] text-green-400"
                            style={{ background: "rgba(34,197,94,0.1)" }}
                          >
                            ✓ AUTHENTICATED
                          </span>
                        ) : (
                          <span
                            className="rounded-full border border-amber-500/40 px-2 py-0.5 font-heading text-[10px] text-amber-300"
                            style={{ background: "rgba(245,158,11,0.1)" }}
                          >
                            ⚠ DISPUTED
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => setExpandedNuzul(expanded ? null : index)}
                          className="inline-flex min-h-[44px] items-center rounded border border-gold/40 px-3 py-1.5 font-heading text-xs text-gold/70 hover:bg-gold/10"
                        >
                          {expanded ? "▲ Close" : "▼ Read"}
                        </button>
                      </div>
                    </div>
                    <p className="mt-3 font-body text-xs italic text-parchment/40">Source: {nuzul.source}</p>

                    {expanded ? (
                      <div className="mt-5 space-y-5">
                        <div
                          className="rounded-[10px] border border-[rgba(167,139,250,0.12)] px-5 py-4"
                          style={{ background: "rgba(167,139,250,0.04)" }}
                        >
                          <p className="font-heading text-[10px] tracking-widest text-violet-300/60">THE OCCASION</p>
                          <p className="mt-2 font-body text-[15px] leading-[1.9] text-parchment/80">{nuzul.narrative}</p>
                        </div>

                        {nuzul.arabicSource ? (
                          <div
                            className="rounded-[10px] border border-gold/15 px-[18px] py-3.5"
                            style={{ background: "rgba(201,146,42,0.04)" }}
                          >
                            <p className="font-heading text-[10px] tracking-widest text-gold/40">ORIGINAL ARABIC</p>
                            <p
                              className="mt-2 break-words font-arabic text-[20px] leading-[2] text-gold/80"
                              dir="rtl"
                            >
                              {nuzul.arabicSource}
                            </p>
                          </div>
                        ) : null}

                        <div
                          className="rounded-lg px-3 py-3"
                          style={{ background: "rgba(255,255,255,0.02)" }}
                        >
                          <p className="font-heading text-[10px] text-gold/40">SCHOLARLY SOURCE</p>
                          <p className="mt-1 font-body text-[13px] text-parchment/65">{nuzul.source}</p>
                        </div>

                        {nuzul.authNote ? (
                          <div
                            className="rounded-lg border-l-[3px] py-3 pl-4 pr-3"
                            style={{
                              background: "rgba(245,158,11,0.05)",
                              borderLeftColor: "rgba(245,158,11,0.4)",
                            }}
                          >
                            <p className="font-heading text-[10px] tracking-widest text-amber-400/70">
                              SCHOLARLY NOTES
                            </p>
                            <p className="mt-2 font-body text-xs italic leading-[1.7] text-parchment/55">
                              {nuzul.authNote}
                            </p>
                          </div>
                        ) : null}

                        {!nuzul.isAuthenticated ? (
                          <div
                            className="rounded-lg border-l-[3px] border-amber-500 py-3 pl-4 pr-3 text-xs leading-relaxed"
                            style={{
                              background: "rgba(245,158,11,0.08)",
                              color: "#fcd34d",
                            }}
                          >
                            ⚠️ Scholars have discussed the authenticity of this occasion. Both views are presented
                            here for completeness. Refer to the scholarly notes above.
                          </div>
                        ) : null}

                        <button
                          type="button"
                          onClick={() => setExpandedNuzul(null)}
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
              className="mx-auto mt-10 max-w-[680px] overflow-hidden rounded-[14px] border border-white/[0.06] p-4 md:px-6 md:py-5"
              style={{ background: "rgba(255,255,255,0.02)" }}
            >
              <p className="font-heading text-[10px] tracking-widest text-gold/50">HISTORICAL SETTING</p>
              <p className="mt-3 font-body text-[14px] leading-[1.8] text-parchment/65">
                Al-Fatihah was revealed in the early Makkan period, before the Hijra to Madinah. The Muslims were few,
                the revelation was new, and the Prophet ﷺ was establishing the foundations of the religion. Every āyah
                revealed carried enormous weight for those early believers who had nothing but their faith and this
                Quran.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {["📍 Makkah", "🕐 Early Revelation", "~610 CE"].map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-gold/15 px-3 py-1 font-heading text-[11px] text-parchment/50"
                    style={{ background: "#0a0c12" }}
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </section>

            <section
              className="mx-auto mt-10 max-w-[680px] overflow-hidden rounded-2xl border border-gold/20 p-4 text-center md:px-6 md:py-6"
              style={{ background: "rgba(201,146,42,0.04)" }}
            >
              <p className="break-words font-arabic text-[26px] font-normal text-gold" dir="rtl">
                تَأَمَّل
              </p>
              <p className="mx-auto mt-4 max-w-lg font-body text-base leading-[1.8] text-parchment/80">
                Knowing the context in which this āyah was revealed — how does this change the way you will recite it in
                your next prayer?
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
                  <p className="font-arabic text-[24px] text-gold" dir="rtl">
                    اللَّهُ أَكْبَر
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
