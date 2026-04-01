"use client";

import Link from "next/link";
import { useMemo } from "react";
import AL_FATIHAH from "@/data/al-fatihah";
import type { AyahLesson } from "@/data/types";
import GeometricBackground from "@/components/shared/GeometricBackground";
import { useGameStore } from "@/store/useGameStore";

const PHASES = ["grammar", "hadith", "nuzul", "fawaid"] as const;
const PHASE_LABELS: Record<(typeof PHASES)[number], string> = {
  grammar: "⚖️ Grammar",
  hadith: "📜 Hadith",
  nuzul: "🕌 Nuzūl",
  fawaid: "💡 Fawā'id",
};

const LEVELS = [
  { min: 0, max: 99, ar: "طَالِب", en: "Talib" },
  { min: 100, max: 299, ar: "طَالِبُ الْعِلْم", en: "Talib al-Ilm" },
  { min: 300, max: 599, ar: "فَقِيه", en: "Faqih" },
  { min: 600, max: 999, ar: "عَالِم", en: "Alim" },
  { min: 1000, max: 99999, ar: "إِمَام", en: "Imam" },
];

function truncate(s: string, max: number) {
  const t = s.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  return `${t.slice(0, max)}…`;
}

export default function ProgressPage() {
  const xp = useGameStore((s) => s.xp);
  const streak = useGameStore((s) => s.streak);
  const completedHalaqas = useGameStore((s) => s.completedHalaqas);

  const ayahProgress = useMemo(() => {
    return AL_FATIHAH.map((lesson: AyahLesson) => {
      const phases = PHASES.map((phase) => ({
        phase,
        label: PHASE_LABELS[phase],
        done: completedHalaqas.includes(`1-${lesson.ayahNumber}-${phase}`),
      }));
      const doneCount = phases.filter((p) => p.done).length;
      const totalXp = lesson.xpGrammar + lesson.xpHadith + lesson.xpNuzul + lesson.xpFawaid;
      return { lesson, phases, doneCount, totalXp };
    });
  }, [completedHalaqas]);

  const totalSessions = 28;
  const completedSessions = useMemo(
    () => ayahProgress.reduce((acc, a) => acc + a.doneCount, 0),
    [ayahProgress]
  );
  const overallPct = Math.round((completedSessions / totalSessions) * 100);

  const currentLevel = useMemo(() => {
    return LEVELS.find((l) => xp >= l.min && xp <= l.max) ?? LEVELS[0];
  }, [xp]);
  const levelIndex = LEVELS.indexOf(currentLevel);
  const displayLevel = levelIndex + 1;
  const nextLevel = LEVELS[levelIndex + 1];
  const xpToNext = nextLevel ? nextLevel.min - xp : 0;

  const tierProgressPct = useMemo(() => {
    if (!nextLevel) return 100;
    const span = nextLevel.min - currentLevel.min;
    if (span <= 0) return 100;
    return Math.min(100, Math.max(0, ((xp - currentLevel.min) / span) * 100));
  }, [xp, currentLevel, nextLevel]);

  const achievements = useMemo(
    () => [
      {
        id: "first_steps",
        title: "First Steps",
        arabicTitle: "الخُطْوَةُ الأُولَى",
        desc: "Complete your first halaqa",
        icon: "🌱",
        unlocked: completedSessions >= 1,
      },
      {
        id: "bismillah",
        title: "Bismillah",
        arabicTitle: "بِسْمِ اللَّه",
        desc: "Complete all 4 halaqas of Ayah 1",
        icon: "✨",
        unlocked: ayahProgress[0]?.doneCount === 4,
      },
      {
        id: "halfway",
        title: "Halfway There",
        arabicTitle: "فِي مُنْتَصَفِ الطَّرِيق",
        desc: "Complete 14 of 28 sessions",
        icon: "⚡",
        unlocked: completedSessions >= 14,
      },
      {
        id: "grammarian",
        title: "The Grammarian",
        arabicTitle: "النَّحْوِيّ",
        desc: "Complete all 7 Grammar halaqas",
        icon: "⚖️",
        unlocked: AL_FATIHAH.every((l) => completedHalaqas.includes(`1-${l.ayahNumber}-grammar`)),
      },
      {
        id: "muhaddith",
        title: "The Muhaddith",
        arabicTitle: "الْمُحَدِّث",
        desc: "Complete all 7 Hadith halaqas",
        icon: "📜",
        unlocked: AL_FATIHAH.every((l) => completedHalaqas.includes(`1-${l.ayahNumber}-hadith`)),
      },
      {
        id: "fatihah_master",
        title: "Master of Al-Fatihah",
        arabicTitle: "حَافِظُ الْفَاتِحَة",
        desc: "Complete all 28 sessions of Al-Fatihah",
        icon: "🏆",
        unlocked: completedSessions === 28,
      },
      {
        id: "streak_7",
        title: "On Fire",
        arabicTitle: "مُثَابِر",
        icon: "🔥",
        desc: "Maintain a 7-day streak",
        unlocked: streak >= 7,
      },
    ],
    [completedSessions, ayahProgress, completedHalaqas, streak]
  );

  return (
    <main className="relative min-h-screen" style={{ background: "#07090F" }}>
      <style>{`
        @keyframes progress-orb-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
        .progress-scholar-orb {
          animation: progress-orb-pulse 3s ease-in-out infinite;
        }
      `}</style>
      <GeometricBackground />

      <div className="relative z-10 mx-auto max-w-[900px] px-4 pb-24 pt-6">
        <Link
          href="/"
          className="mb-6 inline-flex min-h-[44px] items-center gap-1 font-heading text-sm text-gold hover:opacity-80"
        >
          ← Back to World Map
        </Link>

        <header className="mb-10 text-center">
          <h1 className="break-words font-arabic text-[30px] font-normal text-gold md:text-[40px]" dir="rtl">
            مَسِيرَةُ الْعِلْم
          </h1>
          <p className="mt-3 font-heading text-[18px] tracking-[0.25em] text-parchment">YOUR JOURNEY OF KNOWLEDGE</p>
          <p className="mt-3 font-body text-[14px] italic text-parchment/60">
            Every step in knowledge is a step closer to Allah
          </p>
        </header>

        <section
          className="mx-auto mb-12 max-w-[680px] overflow-hidden rounded-[18px] border border-gold/25 p-4 md:p-7"
          style={{
            background: "linear-gradient(135deg, rgba(201,146,42,0.08), rgba(201,146,42,0.03))",
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              className="progress-scholar-orb h-[60px] w-[60px] shrink-0 rounded-full"
              style={{
                background: "radial-gradient(circle, #C9922A66 0%, transparent 70%)",
              }}
              aria-hidden
            />
            <div className="min-w-0 flex-1 overflow-hidden text-center sm:px-2">
              <p className="break-words font-arabic text-[28px] font-normal text-gold md:text-[32px]" dir="rtl">
                {currentLevel.ar}
              </p>
              <p className="mt-1 font-heading text-xs tracking-[0.2em] text-parchment/50">
                {currentLevel.en.toUpperCase()}
              </p>
              <p className="mt-1 font-heading text-[11px] text-gold/60">Level {displayLevel}</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="font-heading text-[28px] text-gold">{xp} XP</p>
              <p className="mt-1 font-heading text-[13px] text-parchment/60">
                🔥 {streak} day streak
              </p>
            </div>
          </div>

          <hr className="my-6 border-gold/10" />

          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-parchment/40">
            <span className="font-heading">Level {displayLevel}</span>
            <span className="font-heading">
              {nextLevel ? (
                <>
                  Level {displayLevel + 1} — {nextLevel.en}
                </>
              ) : (
                "Peak rank"
              )}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[#0a0c12]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold via-gold-light to-gold transition-all duration-500"
              style={{ width: `${tierProgressPct}%` }}
            />
          </div>
          {nextLevel ? (
            <p className="mt-3 text-center font-arabic text-base text-gold/60" dir="rtl">
              {xpToNext} XP to {nextLevel.ar}
            </p>
          ) : (
            <p className="mt-3 text-center font-arabic text-base text-gold/60" dir="rtl">
              Maximum level achieved — سُبْحَانَ اللَّه
            </p>
          )}
        </section>

        <section className="mb-10">
          <p className="mb-4 text-center font-heading text-[10px] tracking-[0.3em] text-gold/40">AL-FATIHAH PROGRESS</p>
          <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {[
              { n: `${completedSessions} / 28`, l: "Sessions Done" },
              { n: `${overallPct}%`, l: "Complete" },
              { n: `${streak}`, l: "Current Streak 🔥" },
            ].map((b) => (
              <div
                key={b.l}
                className="rounded-xl border border-gold/15 p-4 text-center md:px-4 md:py-4"
                style={{ background: "rgba(17, 20, 31, 0.9)" }}
              >
                <p className="font-heading text-2xl text-gold">{b.n}</p>
                <p className="mt-1 font-heading text-[11px] text-parchment/50">{b.l}</p>
              </div>
            ))}
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-[#0a0c12]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold via-gold-light to-gold transition-[width] duration-[600ms] ease-out"
              style={{ width: `${overallPct}%` }}
            />
          </div>
          <p className="mt-2 text-center font-heading text-[11px] text-gold/50">
            {overallPct}% of Al-Fatihah complete
          </p>
        </section>

        <section className="mb-10">
          <p className="mb-4 text-center font-heading text-[10px] tracking-[0.25em] text-gold/40">ĀYAH BREAKDOWN</p>
          <div className="space-y-2">
            {ayahProgress.map(({ lesson, phases, doneCount, totalXp }) => (
              <div
                key={lesson.ayahNumber}
                className="flex flex-col gap-4 rounded-xl border border-gold/10 p-4 sm:flex-row sm:flex-wrap sm:items-stretch md:px-5 md:py-4"
                style={{ background: "rgba(255,255,255,0.02)" }}
              >
                <div className="flex w-full shrink-0 flex-row items-center gap-4 sm:w-[70px] sm:flex-col sm:justify-center sm:text-center">
                  <span className="font-heading text-xl text-gold">{lesson.ayahNumber}</span>
                  <span
                    className={`font-heading text-[11px] sm:mt-1 ${doneCount === 4 ? "text-emerald-400" : "text-parchment/40"}`}
                  >
                    {doneCount}/4
                  </span>
                </div>
                <div className="min-w-0 flex-1 overflow-hidden">
                  <p className="break-words font-arabic text-lg text-gold" dir="rtl">
                    {truncate(lesson.arabic, 50)}
                  </p>
                  <p className="mt-1 hidden font-body text-xs italic text-parchment/55 sm:block">
                    {truncate(lesson.translation, 60)}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {phases.map((p) => (
                      <span
                        key={p.phase}
                        className={`rounded-full px-2 py-0.5 font-heading text-[11px] ${
                          p.done
                            ? "bg-gold text-[#07090F]"
                            : "border border-parchment/20 text-parchment/30"
                        }`}
                      >
                        {p.label}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/halaqa/1/${lesson.ayahNumber}/grammar`}
                    className="mt-3 inline-flex min-h-[44px] items-center font-heading text-xs text-gold hover:underline sm:hidden"
                  >
                    Enter →
                  </Link>
                </div>
                <div className="flex w-full shrink-0 flex-col items-stretch justify-center sm:w-[120px] sm:items-end">
                  <span className="font-heading text-[13px] text-gold/60 sm:text-right">{totalXp} XP</span>
                  {doneCount === 4 ? (
                    <span className="mt-1 font-heading text-xs text-emerald-400 sm:text-right">✅ Mastered</span>
                  ) : doneCount > 0 ? (
                    <span className="mt-1 font-heading text-[11px] text-amber-400/90 sm:text-right">In Progress</span>
                  ) : (
                    <span className="mt-1 font-heading text-[11px] text-parchment/30 sm:text-right">Not Started</span>
                  )}
                  <Link
                    href={`/halaqa/1/${lesson.ayahNumber}/grammar`}
                    className="mt-2 hidden min-h-[44px] items-center font-heading text-xs text-gold hover:underline sm:flex sm:justify-end"
                  >
                    Enter →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <p className="mb-4 text-center font-heading text-[10px] tracking-[0.25em] text-gold/40">ACHIEVEMENTS</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {achievements.map((a) => (
              <div
                key={a.id}
                className={`relative rounded-[14px] border p-4 text-center md:p-[18px] ${
                  a.unlocked ? "border-gold/30" : "border-white/[0.06]"
                }`}
                style={{
                  background: a.unlocked ? "rgba(201,146,42,0.08)" : "rgba(255,255,255,0.02)",
                  opacity: a.unlocked ? 1 : 0.45,
                  filter: a.unlocked ? undefined : "grayscale(0.5)",
                }}
              >
                <div className="text-[32px]">{a.icon}</div>
                <p
                  className={`mt-2 font-arabic text-base ${a.unlocked ? "text-gold" : "text-parchment/40"}`}
                  dir="rtl"
                >
                  {a.arabicTitle}
                </p>
                <p className={`mt-1 font-heading text-xs ${a.unlocked ? "text-parchment/70" : "text-parchment/30"}`}>
                  {a.title}
                </p>
                <p className="mt-1 font-body text-[11px] italic text-parchment/50">{a.desc}</p>
                <span
                  className={`absolute bottom-2 right-2 text-[10px] ${a.unlocked ? "text-gold" : "opacity-40"}`}
                >
                  {a.unlocked ? "✓" : "🔒"}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <p className="mb-4 text-center font-heading text-[10px] tracking-[0.25em] text-gold/40">MORE KNOWLEDGE AWAITS</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {[
              { ar: "مُدُنُ التَّفْسِير", en: "Cities of Tafsir" },
              { ar: "السُّوقُ الْإِسْلَامِيّ", en: "Suq al-Islami" },
              { ar: "زَاوِيَةُ الرُّوح", en: "Zawiya al-Ruh" },
            ].map((d) => (
              <div
                key={d.en}
                className="rounded-xl border border-dashed border-gold/15 px-4 py-4 text-center opacity-40"
              >
                <p className="font-arabic text-lg text-gold" dir="rtl">
                  {d.ar}
                </p>
                <p className="mt-1 font-heading text-[11px] text-parchment/50">🔒 Coming Soon</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="text-center">
          <p className="font-arabic text-lg text-gold/30" dir="rtl">
            طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِم
          </p>
          <p className="mt-2 font-body text-sm italic text-parchment/25">
            Seeking knowledge is an obligation upon every Muslim
          </p>
          <p className="mt-1 font-body text-xs text-parchment/25">— Sunan Ibn Majah</p>
        </footer>
      </div>
    </main>
  );
}
