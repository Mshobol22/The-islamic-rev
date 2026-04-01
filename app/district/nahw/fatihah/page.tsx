"use client";

import Link from "next/link";
import AL_FATIHAH from "@/data/al-fatihah";
import type { AyahLesson } from "@/data/types";
import GeometricBackground from "@/components/shared/GeometricBackground";
import { useGameStore } from "@/store/useGameStore";

const BG = "#07090F";
const TOTAL_SESSIONS = 28;

const ORDINALS: Record<number, string> = {
  1: "الأولى",
  2: "الثانية",
  3: "الثالثة",
  4: "الرابعة",
  5: "الخامسة",
  6: "السادسة",
  7: "السابعة",
};

const PHASES = [
  { key: "grammar", label: "⚖️ Grammar" },
  { key: "hadith", label: "📜 Hadith" },
  { key: "nuzul", label: "🕌 Nuzūl" },
  { key: "fawaid", label: "💡 Fawā'id" },
] as const;

const FULL_SURAH_TEXT = `بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ﴿١﴾ الرَّحْمَٰنِ الرَّحِيمِ ﴿٢﴾ 
مَالِكِ يَوْمِ الدِّينِ ﴿٣﴾ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ﴿٤﴾
اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ﴿٥﴾
صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ 
غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ ﴿٦﴾`;

export default function FatihahSurahPage() {
  const completedHalaqas = useGameStore((s) => s.completedHalaqas);

  const sessionsDone = completedHalaqas.filter((id) => id.startsWith("1-")).length;
  const progressPct = Math.min(100, (sessionsDone / TOTAL_SESSIONS) * 100);

  const phaseDone = (surah: number, ayah: number, phase: (typeof PHASES)[number]["key"]) =>
    completedHalaqas.includes(`${surah}-${ayah}-${phase}`);

  const allPhasesDone = (lesson: AyahLesson) =>
    PHASES.every((p) => phaseDone(lesson.surahNumber, lesson.ayahNumber, p.key));

  const ayahTotalXp = (lesson: AyahLesson) =>
    lesson.xpGrammar + lesson.xpHadith + lesson.xpNuzul + lesson.xpFawaid;

  return (
    <main className="relative min-h-screen" style={{ background: BG }}>
      <GeometricBackground />

      <div className="relative z-10 mx-auto max-w-[860px] px-6 py-8">
        <Link
          href="/district/nahw"
          className="mb-8 inline-flex min-h-[44px] items-center gap-1.5 font-heading text-sm text-gold hover:opacity-80"
        >
          <span aria-hidden>←</span>
          Back to Madrasa al-Nahw
        </Link>

        <header className="mb-8 text-center">
          <h1 className="break-words font-arabic text-[31px] font-normal text-gold md:text-[42px]" dir="rtl">
            سُورَةُ الْفَاتِحَة
          </h1>
          <p className="mt-3 font-heading text-[20px] tracking-[0.3em] text-parchment">
            SURAH AL-FATIHAH — THE OPENING
          </p>
          <p className="mt-3 font-body text-[14px] italic text-parchment/60">
            7 ayahs · 4 halaqas per ayah · 28 total sessions
          </p>
        </header>

        <div className="mb-10 flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-heading text-parchment/80">Your Progress</span>
          <span className="font-heading tabular-nums text-gold-light">
            {sessionsDone} / {TOTAL_SESSIONS} sessions complete
          </span>
        </div>
        <div className="mb-10 h-[6px] overflow-hidden rounded-full bg-[#0a0c12]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-gold via-gold-light to-gold transition-all duration-500"
            style={{ width: `${progressPct}%`, maxWidth: "100%" }}
          />
        </div>

        <div
          className="mx-auto mb-12 max-w-[680px] overflow-hidden rounded-2xl border border-gold/20 p-4 text-center md:px-6 md:py-6"
          style={{ background: "rgba(255,255,255,0.03)" }}
        >
          <p
            className="whitespace-pre-line break-words text-center font-arabic text-[28px] font-normal leading-[2.2] text-gold"
            dir="rtl"
          >
            {FULL_SURAH_TEXT}
          </p>
          <p className="mt-4 font-body text-[11px] text-parchment/30">
            Recite before beginning. This is the foundation.
          </p>
        </div>

        <p
          className="mb-6 text-center font-heading text-[11px] tracking-[0.35em] text-gold/50"
          style={{ letterSpacing: "4px" }}
        >
          SELECT AN ĀYAH TO ENTER ITS HALAQA
        </p>

        <div className="flex flex-col gap-3">
          {AL_FATIHAH.map((lesson: AyahLesson) => {
            const done = allPhasesDone(lesson);
            const totalXp = ayahTotalXp(lesson);

            return (
              <article
                key={lesson.ayahNumber}
                className={`rounded-[14px] border border-gold/15 border-l-4 border-l-[#3b82f6] p-4 transition-all duration-200 ease-out hover:-translate-y-[2px] hover:border-gold/30 md:p-6 ${
                  done ? "bg-gold/[0.05]" : "bg-[rgba(255,255,255,0.02)]"
                }`}
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-stretch">
                  <div className="flex w-full shrink-0 flex-row items-start gap-4 sm:w-[80px] sm:flex-col sm:items-center">
                    <div
                      className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full border-2 font-heading text-2xl text-gold"
                      style={{ borderColor: "rgba(201,146,42,0.4)" }}
                    >
                      {lesson.ayahNumber}
                    </div>
                    <p className="font-arabic text-xs text-parchment/40 sm:text-center" dir="rtl">
                      {ORDINALS[lesson.ayahNumber]}
                    </p>
                  </div>

                  <div className="min-w-0 flex-1 overflow-hidden">
                    <p className="break-words font-arabic text-[22px] leading-[1.9] text-gold" dir="rtl">
                      {lesson.arabic}
                    </p>
                    <p className="mt-2 font-body text-xs italic text-parchment/50">{lesson.transliteration}</p>
                    <p className="mt-2 font-body text-[13px] text-parchment/70">{lesson.translation}</p>
                    <p className="mt-2 font-body text-[10px] text-parchment/30">— {lesson.translationSource}</p>
                  </div>

                  <div className="flex w-full shrink-0 flex-col gap-2 sm:w-[160px]">
                    {PHASES.map((p) => {
                      const complete = phaseDone(lesson.surahNumber, lesson.ayahNumber, p.key);
                      return (
                        <div
                          key={p.key}
                          className={`rounded-full border px-2.5 py-1.5 text-center font-heading text-[0.65rem] leading-tight ${
                            complete
                              ? "border-gold/50 bg-gold text-[#07090F]"
                              : "border-parchment/25 bg-transparent text-parchment/50"
                          }`}
                        >
                          {complete ? "✅" : "⭕"} {p.label}
                        </div>
                      );
                    })}
                    <p className="pt-1 text-center font-heading text-[0.7rem] text-gold/70">{totalXp} XP</p>
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  {done ? (
                    <Link
                      href={`/halaqa/1/${lesson.ayahNumber}/grammar`}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border-2 border-gold/50 px-5 py-2.5 text-center font-heading text-sm font-semibold text-gold transition-colors hover:bg-gold/10"
                    >
                      ✅ Review
                    </Link>
                  ) : (
                    <Link
                      href={`/halaqa/1/${lesson.ayahNumber}/grammar`}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg px-5 py-2.5 text-center font-heading text-sm font-semibold transition-colors hover:opacity-90"
                      style={{ background: "#C9922A", color: "#07090F" }}
                    >
                      Enter Halaqa →
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div
          className="mx-auto mt-10 max-w-2xl rounded-xl border border-gold/15 px-4 py-4 text-center"
          style={{ background: "rgba(17, 20, 31, 0.95)" }}
        >
          <p className="font-heading text-sm text-parchment/90">Complete all 28 sessions to master Al-Fatihah</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs">
            <span className="rounded-full border border-gold/25 bg-gold/10 px-3 py-1 font-heading text-parchment/85">
              28 Sessions
            </span>
            <span className="text-parchment/30">·</span>
            <span className="rounded-full border border-gold/25 bg-gold/10 px-3 py-1 font-heading text-parchment/85">
              700+ XP Total
            </span>
            <span className="text-parchment/30">·</span>
            <span className="rounded-full border border-gold/25 bg-gold/10 px-3 py-1 font-heading text-parchment/85">
              4 Sciences
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
