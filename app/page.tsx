"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import GeometricBackground from "@/components/shared/GeometricBackground";
import ScholarLight from "@/components/shared/ScholarLight";
import { selectLevel, selectLevelTitle, useGameStore } from "@/store/useGameStore";

const DAILY_AYAHS = [
  {
    arabic: "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
    translation: "Indeed, with hardship comes ease.",
    surah: "Ash-Sharh 94:6",
    note: "Nahw: إِنَّ puts اسم in nasb — الْعُسْرَ is mansub",
  },
  {
    arabic: "وَعَلَّمَكَ مَا لَمْ تَكُن تَعْلَمُ",
    translation: "And He taught you what you did not know.",
    surah: "An-Nisa 4:113",
    note: "Sarf: عَلَّمَ is Form II — causative 'caused to know'",
  },
  {
    arabic: "فَاذْكُرُونِي أَذْكُرْكُمْ",
    translation: "Remember Me and I will remember you.",
    surah: "Al-Baqarah 2:152",
    note: "Balagha: Tibaq — perfect parallel structure",
  },
  {
    arabic: "كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ",
    translation: "Every soul will taste death.",
    surah: "Al-Imran 3:185",
    note: "Sarf: ذَائِقَةُ is اسم الفاعل — active participle",
  },
  {
    arabic: "وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا",
    translation: "Whoever fears Allah, He will make a way out for them.",
    surah: "At-Talaq 65:2",
    note: "Nahw: conditional sentence — شرط and جواب",
  },
  {
    arabic: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
    translation: "Indeed, Allah is with the patient.",
    surah: "Al-Baqarah 2:153",
    note: "Nahw: إِنَّ + mubtada mansub + khabar marfu'",
  },
  {
    arabic: "وَهُوَ الْعَلِيمُ الْحَكِيمُ",
    translation: "And He is the All-Knowing, the All-Wise.",
    surah: "Al-Baqarah 2:32",
    note: "Sarf: الْعَلِيمُ — اسم الفاعل from root ع-ل-م",
  },
];

type DistrictCardConfig = {
  id: string;
  title: string;
  arabic: string;
  description: string;
  accent: string;
  sessions: string;
  href?: string;
  unlocked: boolean;
};

const DISTRICTS: DistrictCardConfig[] = [
  {
    id: "nahw",
    title: "Madrasa al-Nahw",
    arabic: "مَدْرَسَةُ النَّحْو",
    description: "Grammar, morphology & rhetoric of the Quran",
    accent: "#1e40af",
    sessions: "0 / 28",
    href: "/district/nahw",
    unlocked: true,
  },
  {
    id: "hadith",
    title: "Cities of Hadith",
    arabic: "مُدُنُ الْحَدِيث",
    description: "Authenticated narrations of the Prophet ﷺ",
    accent: "#0f766e",
    sessions: "0 / 21",
    href: "/district/hadith",
    unlocked: true,
  },
  {
    id: "tafsir",
    title: "Cities of Tafsir",
    arabic: "مُدُنُ التَّفْسِير",
    description: "Quranic exegesis from the classical scholars",
    accent: "#7c3aed",
    sessions: "Coming Soon",
    unlocked: false,
  },
  {
    id: "suq",
    title: "Suq al-Islami",
    arabic: "السُّوقُ الْإِسْلَامِيّ",
    description: "Islamic business dealings and finance",
    accent: "#15803d",
    sessions: "Coming Soon",
    unlocked: false,
  },
  {
    id: "zawiya",
    title: "Zawiya al-Ruh",
    arabic: "زَاوِيَةُ الرُّوح",
    description: "Purification of the soul and spiritual stations",
    accent: "#9f1239",
    sessions: "Coming Soon",
    unlocked: false,
  },
];

export default function Home() {
  const xp = useGameStore((s) => s.xp);
  const streak = useGameStore((s) => s.streak);
  const levelTitle = useGameStore(selectLevelTitle);
  const level = useGameStore(selectLevel);
  const checkAndUpdateStreak = useGameStore((s) => s.checkAndUpdateStreak);

  const dailyAyah = DAILY_AYAHS[new Date().getDay()];

  const [xpBarShownPct, setXpBarShownPct] = useState(0);

  useEffect(() => {
    checkAndUpdateStreak();
  }, [checkAndUpdateStreak]);

  const { nextLevelXP, progressInLevelPct, xpInCurrentLevel } = useMemo(() => {
    const nextThreshold = level * 100;
    const into = xp - (level - 1) * 100;
    const pct = Math.min(100, Math.max(0, (into / 100) * 100));
    return {
      nextLevelXP: nextThreshold,
      progressInLevelPct: pct,
      xpInCurrentLevel: Math.min(100, Math.max(0, into)),
    };
  }, [xp, level]);

  useEffect(() => {
    setXpBarShownPct(0);
    const t = requestAnimationFrame(() => {
      requestAnimationFrame(() => setXpBarShownPct(progressInLevelPct));
    });
    return () => cancelAnimationFrame(t);
  }, [progressInLevelPct]);

  const levelEnglishUpper = levelTitle.english.toUpperCase();

  return (
    <main className="relative min-h-screen px-4 py-6 sm:px-6 md:py-8">
      <GeometricBackground />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-3rem)] max-w-6xl flex-col gap-10 pb-8 md:min-h-[calc(100vh-4rem)]">
        {/* Top bar */}
        <header className="flex min-w-0 flex-col gap-4 border-b border-gold/20 pb-4 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
          <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center md:gap-4">
            <div className="flex min-w-0 flex-wrap items-center gap-3">
              <div
                className="rounded-lg border border-gold/50 bg-panel/90 px-3 py-2 text-center shadow-[0_0_20px_rgba(201,146,42,0.15)]"
                title={`Level ${level}`}
              >
                <p className="font-heading text-[0.65rem] uppercase tracking-[0.2em] text-parchment/55">{levelEnglishUpper}</p>
              </div>
              <p
                className="min-w-0 max-w-full break-words font-arabic text-xl font-semibold leading-tight text-gold-light md:text-2xl"
                dir="rtl"
              >
                {levelTitle.arabic}
              </p>
            </div>
            <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 md:gap-4">
              <div className="hidden h-8 w-px shrink-0 bg-gold/25 sm:block" aria-hidden />
              <p className="font-heading text-sm text-gold-light">
                <span className="text-parchment/60">XP</span>{" "}
                <span className="text-lg font-semibold tabular-nums text-gold-light">
                  {xpInCurrentLevel} / 100
                </span>
              </p>
              <Link
                href="/progress"
                className="inline-flex min-h-[44px] items-center font-heading text-[12px] text-gold/60 transition-colors hover:text-gold"
              >
                My Progress →
              </Link>
              <div className="flex min-h-[44px] items-center gap-1.5 rounded-md border border-orange-500/30 bg-orange-950/20 px-2.5 py-1.5">
                {streak === 0 ? (
                  <span className="font-heading text-xs text-orange-200/95">🔥 Start your streak!</span>
                ) : (
                  <>
                    <span aria-hidden>🔥</span>
                    <span className="font-heading text-sm tabular-nums text-orange-200">{streak}</span>
                    <span className="text-xs text-parchment/50">days</span>
                  </>
                )}
              </div>
            </div>
          </div>
          <p
            className="w-full min-w-0 break-words text-right font-arabic text-base text-gold/30 sm:w-auto sm:max-w-[200px] sm:text-left md:max-w-none md:text-right"
            style={{ fontSize: 16 }}
            dir="rtl"
          >
            بِسْمِ اللَّهِ
          </p>
        </header>

        {/* Hero */}
        <section className="text-center">
          <h1 className="font-arabic text-[34px] font-normal leading-tight text-gold md:text-5xl md:leading-[1.25]" dir="rtl">
            تَعَلَّمِ الْعَرَبِيَّةَ
          </h1>
          <p className="mt-3 font-heading text-xl tracking-[0.28em] text-gold-light sm:text-2xl">The Islamic Rev</p>
          <p
            className="mx-auto mt-4 max-w-xl break-words font-arabic italic text-parchment"
            style={{ fontSize: 18, opacity: 0.3 }}
            dir="rtl"
          >
            ﴿ وَعَلَّمَهُ الْبَيَانَ ﴾ — Ar-Rahman 55:4
          </p>
        </section>

        {/* Scholar + dialogue */}
        <section className="flex flex-col items-center gap-5">
          <ScholarLight name="Guide" nameArabic="الْمُرْشِد" size="md" />
          <div
            className="mx-auto w-full max-w-[520px] overflow-hidden rounded-2xl border border-[rgba(201,146,42,0.3)] p-4 text-center md:px-7 md:py-5"
            style={{ background: "rgba(201,146,42,0.06)" }}
          >
            <p className="break-words font-arabic font-normal text-gold" style={{ fontSize: 24 }} dir="rtl">
              السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ
            </p>
            <p
              className="mt-3 font-body text-[15px] italic leading-relaxed text-parchment/80"
            >
              Welcome, seeker. The doors of knowledge are open.
              <br />
              Where will you begin?
            </p>
          </div>
        </section>

        {/* Daily Ayah */}
        <section className="mx-auto w-full max-w-3xl">
          <div className="relative overflow-hidden rounded-2xl border border-gold/50 bg-panel/95 p-4 shadow-[0_0_30px_rgba(201,146,42,0.08)] md:p-6">
            <p
              className="absolute left-5 top-5 font-heading uppercase tracking-[0.25em] text-gold/60 sm:left-6 sm:top-6"
              style={{ fontSize: 10 }}
            >
              ĀYAH OF THE DAY
            </p>
            <div className="pt-7 text-center sm:pt-8">
              <p className="break-words font-arabic text-[28px] font-normal text-gold md:text-[32px]" dir="rtl">
                {dailyAyah.arabic}
              </p>
              <p className="mt-4 font-body text-base italic text-parchment/80">{dailyAyah.translation}</p>
              <p className="mt-2 text-right text-sm text-parchment/40" dir="ltr">
                {dailyAyah.surah}
              </p>
            </div>
            <hr className="my-5 border-gold/20" />
            <div className="flex flex-col gap-2 rounded-lg bg-gold/10 px-3 py-2.5 sm:flex-row sm:items-start sm:gap-3">
              <span className="shrink-0 rounded-full bg-gold/15 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-gold-light/90">
                📖 LESSON
              </span>
              <p className="text-sm text-parchment/60">{dailyAyah.note}</p>
            </div>
          </div>
        </section>

        {/* District grid */}
        <section className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
          {DISTRICTS.map((d) => {
            const accentStyle = { borderLeftColor: d.accent, borderLeftWidth: 4 } as const;

            if (d.unlocked && d.href) {
              const sessionParts = d.sessions.split(" / ");
              const done = Number(sessionParts[0]) || 0;
              const total = Number(sessionParts[1]) || 1;
              const sessionPct = total > 0 ? Math.min(100, (done / total) * 100) : 0;

              return (
                <div
                  key={d.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-solid border-gold/25 bg-panel/90 p-4 shadow-sm md:p-6"
                  style={accentStyle}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-heading text-[18px] leading-tight text-parchment">{d.title}</h2>
                    <span className="shrink-0 rounded border border-gold/60 px-2 py-0.5 font-heading text-[10px] uppercase tracking-wider text-gold">
                      UNLOCKED
                    </span>
                  </div>
                  <p className="mt-2 break-words font-arabic text-[22px] text-gold" dir="rtl">
                    {d.arabic}
                  </p>
                  <p className="mt-2 font-body text-[13px] leading-snug text-parchment/60">{d.description}</p>
                  <hr className="my-4 border-gold/20" />
                  <p className="text-xs text-parchment/40">{d.sessions} sessions complete</p>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#0a0c12]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-gold to-gold-light"
                      style={{ width: `${sessionPct}%` }}
                    />
                  </div>
                  <Link
                    href={d.href}
                    className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-gold py-2.5 text-center font-heading text-sm font-semibold text-[#07090F] transition-colors hover:bg-gold-light"
                  >
                    Enter →
                  </Link>
                </div>
              );
            }

            return (
              <div
                key={d.id}
                className="pointer-events-none flex flex-col overflow-hidden rounded-xl border border-dashed border-gold/35 bg-panel/60 p-4 opacity-40 md:p-6"
                style={accentStyle}
              >
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-heading text-[18px] leading-tight text-parchment">{d.title}</h2>
                  <span className="text-lg" aria-hidden>
                    🔒
                  </span>
                </div>
                <p className="mt-2 break-words font-arabic text-[22px] text-gold" dir="rtl">
                  {d.arabic}
                </p>
                <p className="mt-2 font-body text-[13px] leading-snug text-parchment/60">{d.description}</p>
                <hr className="my-4 border-gold/20" />
                <p className="text-xs text-parchment/40">{d.sessions}</p>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#0a0c12]">
                  <div className="h-full w-0 rounded-full bg-gold/30" />
                </div>
                <div className="mt-auto flex min-h-[44px] items-center justify-center pt-4">
                  <span className="font-heading text-sm text-parchment/50">Coming Soon</span>
                </div>
              </div>
            );
          })}
        </section>

        {/* XP progress */}
        <footer className="mt-auto space-y-2 pt-4">
          <div className="flex flex-wrap items-end justify-between gap-2 text-sm">
            <span className="text-parchment/85">
              Level <span className="tabular-nums font-semibold text-gold-light">{level}</span>
              <span className="text-parchment/50"> — </span>
              <span className="font-arabic text-gold-light/95" dir="rtl">
                {levelTitle.arabic}
              </span>
            </span>
            <span className="tabular-nums text-parchment/70">
              <span className="font-semibold text-gold-light">{xp}</span>
              <span className="text-parchment/45"> / </span>
              <span className="text-parchment/60">{nextLevelXP}</span> XP
            </span>
          </div>
          <div className="h-3 overflow-hidden rounded-full border border-gold/25 bg-panel">
            <div
              className="xp-bar-fill h-full rounded-full transition-[width] duration-1000 ease-out"
              style={{ width: `${xpBarShownPct}%` }}
            />
          </div>
          {xp === 0 ? (
            <p className="text-center font-body text-xs italic text-parchment/45">
              Complete a halaqa to earn your first XP
            </p>
          ) : null}
        </footer>
      </div>
    </main>
  );
}
