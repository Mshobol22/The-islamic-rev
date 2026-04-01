"use client";

import Link from "next/link";
import { useMemo } from "react";
import GeometricBackground from "@/components/shared/GeometricBackground";
import ScholarLight from "@/components/shared/ScholarLight";
import { useGameStore } from "@/store/useGameStore";

const GOLD = "#C9922A";
const PARCHMENT = "#F2EAD6";
const BG = "#07090F";

const FATIHAH_TOTAL = 28;

export default function NahwDistrictPage() {
  const completedHalaqas = useGameStore((s) => s.completedHalaqas);

  const fatihahComplete = useMemo(
    () => completedHalaqas.filter((id) => id.startsWith("1-")).length,
    [completedHalaqas]
  );

  const fatihahPct = Math.min(100, (fatihahComplete / FATIHAH_TOTAL) * 100);

  return (
    <main className="relative min-h-screen" style={{ background: BG, color: PARCHMENT }}>
      <GeometricBackground />

      <div className="relative z-10 mx-auto max-w-[900px] px-6 py-6">
        {/* 1. Back */}
        <Link
          href="/"
          className="mb-8 inline-flex min-h-[44px] items-center gap-1.5 font-heading text-sm text-gold transition-opacity hover:opacity-80"
          style={{ color: GOLD }}
        >
          <span aria-hidden className="text-base">
            ←
          </span>
          Back to World Map
        </Link>

        {/* 2. District header */}
        <header className="mb-10 text-center">
          <h1 className="break-words font-arabic text-[34px] font-normal text-gold md:text-5xl" dir="rtl">
            مَدْرَسَةُ النَّحْوِ
          </h1>
          <p className="mt-3 font-heading text-[22px] tracking-[0.35em] text-parchment">MADRASA AL-NAHW</p>
          <p className="mx-auto mt-5 max-w-xl font-body text-[15px] italic leading-relaxed text-parchment/60">
            Master the language Allah chose for His final revelation. Every word of the Quran has a grammatical reality —
            learn to see it.
          </p>
        </header>

        {/* 3. Science pills */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {[
            { icon: "⚖️", label: "Naḥw — Grammar" },
            { icon: "🌳", label: "Ṣarf — Morphology" },
            { icon: "✨", label: "Balāgha — Rhetoric" },
          ].map((p) => (
            <span
              key={p.label}
              className="inline-flex min-h-[44px] items-center rounded-full border border-gold/50 bg-gold/20 px-4 py-2 font-heading text-[11px] uppercase tracking-[0.12em] text-parchment"
              style={{ borderColor: `${GOLD}80`, background: "rgba(201, 146, 42, 0.2)" }}
            >
              {p.icon} {p.label}
            </span>
          ))}
        </div>

        {/* 4. Scholar + dialogue */}
        <section className="mb-14 flex flex-col items-center gap-5">
          <ScholarLight name="Ibn Ajurrūm" nameArabic="ابْنُ آجُرُّوم" size="md" />
          <div
            className="mx-auto w-full max-w-[480px] overflow-hidden rounded-2xl border p-4 text-center md:px-7 md:py-5"
            style={{
              borderColor: "rgba(201, 146, 42, 0.3)",
              background: "rgba(201, 146, 42, 0.06)",
            }}
          >
            <p className="break-words font-arabic text-[22px] text-gold" dir="rtl">
              مَنْ أَرَادَ عِلْمَ النَّحْوِ فَلْيَبْدَأْ بِالْبِسْمِلَة
            </p>
            <p className="mt-3 font-body text-[14px] italic leading-relaxed text-parchment/70">
              Whoever seeks the science of grammar,
              <br />
              let him begin with the Bismillah.
            </p>
            <p className="mt-3 font-body text-xs italic text-parchment/45">— Attributed to the scholars of the tradition</p>
          </div>
        </section>

        {/* 5. Surah selector heading */}
        <p
          className="mb-8 text-center font-heading text-[11px] tracking-[0.35em] text-gold/50"
          style={{ letterSpacing: "4px" }}
        >
          CHOOSE YOUR SURAH — HALAQAS AWAIT
        </p>

        {/* 6. Surah cards */}
        <div className="space-y-6">
          {/* Al-Fatihah — unlocked */}
          <article
            className="group relative overflow-hidden rounded-2xl border border-gold/20 p-4 shadow-[0_8px_32px_rgba(59,130,246,0.12)] transition-transform duration-300 hover:-translate-y-[3px] hover:shadow-[0_16px_48px_rgba(59,130,246,0.25),0_0_0_1px_rgba(201,146,42,0.15)] md:p-6"
            style={{
              borderLeftWidth: 4,
              borderLeftColor: "#3b82f6",
              borderTopColor: "rgba(201, 146, 42, 0.2)",
              borderRightColor: "rgba(201, 146, 42, 0.2)",
              borderBottomColor: "rgba(201, 146, 42, 0.2)",
              background: "linear-gradient(135deg, #0c1f40cc, #1e40af33)",
            }}
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-stretch lg:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/40 font-heading text-lg font-bold text-gold"
                    style={{ background: "#0a0e18" }}
                  >
                    1
                  </div>
                  <div>
                    <p className="break-words font-arabic text-[28px] leading-tight text-gold md:text-[32px]" dir="rtl">
                      الْفَاتِحَة
                    </p>
                    <p className="mt-1 font-heading text-sm text-parchment">Al-Fatihah — The Opening</p>
                    <p className="mt-3 max-w-md font-body text-[13px] leading-relaxed text-parchment/60">
                      The most recited text in human history. 7 ayahs · 4 halaqas each · 28 total sessions. Begin here.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex w-full shrink-0 flex-col justify-center gap-3 lg:w-[220px]">
                <div className="text-center lg:text-right">
                  <p className="font-heading text-sm tabular-nums text-gold-light">
                    {fatihahComplete} / {FATIHAH_TOTAL}
                  </p>
                  <p className="text-[0.65rem] uppercase tracking-wider text-parchment/40">sessions complete</p>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[#07090F]/80">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-gold to-gold-light transition-all duration-500"
                    style={{ width: `${fatihahPct}%` }}
                  />
                </div>
                <div className="flex flex-wrap justify-center gap-2 lg:justify-end">
                  {["Naḥw", "Ṣarf", "Balāgha"].map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-gold/30 bg-gold/10 px-2 py-0.5 font-heading text-[0.6rem] tracking-wide text-parchment/80"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <Link
              href="/district/nahw/fatihah"
              className="mt-6 flex min-h-[44px] w-full items-center justify-center rounded-xl py-3 text-center font-heading text-sm font-semibold transition-colors"
              style={{ background: GOLD, color: BG }}
            >
              Begin Al-Fatihah →
            </Link>
          </article>

          {/* Al-Baqarah — locked */}
          <LockedSurahCard
            number={2}
            arabic="الْبَقَرَة"
            english="Al-Baqarah — The Cow"
            description="282 ayahs. The longest surah. Unlock by completing Al-Fatihah first."
            unlockHint="Complete Al-Fatihah to unlock"
          />

          {/* Al-Imran — locked */}
          <LockedSurahCard
            number={3}
            arabic="آلُ عِمْرَان"
            english="Al-Imran — The Family of Imran"
            description="Unlock by completing Al-Baqarah."
            unlockHint="Complete Al-Baqarah to unlock"
          />
        </div>

        {/* 7. Stats row */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          <div
            className="rounded-xl border border-gold/15 px-4 py-5 text-center"
            style={{ background: "rgba(17, 20, 31, 0.9)", borderColor: "rgba(201, 146, 42, 0.15)" }}
          >
            <p className="text-lg">📚</p>
            <p className="mt-2 font-heading text-sm text-parchment">3 Surahs</p>
            <p className="mt-1 font-body text-xs text-parchment/65">Coming over time</p>
          </div>
          <div
            className="rounded-xl border border-gold/15 px-4 py-5 text-center"
            style={{ background: "rgba(17, 20, 31, 0.9)", borderColor: "rgba(201, 146, 42, 0.15)" }}
          >
            <p className="text-lg">⚖️</p>
            <p className="mt-2 font-heading text-sm text-parchment">4 Sciences</p>
            <p className="mt-1 font-body text-xs text-parchment/65">Nahw · Sarf · Balagha · I&apos;rab</p>
          </div>
          <div
            className="rounded-xl border border-gold/15 px-4 py-5 text-center"
            style={{ background: "rgba(17, 20, 31, 0.9)", borderColor: "rgba(201, 146, 42, 0.15)" }}
          >
            <p className="text-lg">🏆</p>
            <p className="mt-2 font-heading text-sm text-parchment">280+ XP</p>
            <p className="mt-1 font-body text-xs text-parchment/65">Available in this district</p>
          </div>
        </div>

        {/* 8. Bottom note */}
        <p className="mx-auto mt-12 max-w-2xl text-center font-body text-xs italic text-parchment/30">
          Content sourced from classical nahw texts including Al-Ajurrumiyya and Alfiyya Ibn Malik
        </p>
      </div>
    </main>
  );
}

function LockedSurahCard({
  number,
  arabic,
  english,
  description,
  unlockHint,
}: {
  number: number;
  arabic: string;
  english: string;
  description: string;
  unlockHint: string;
}) {
  return (
    <article
      className="pointer-events-none relative overflow-hidden rounded-2xl border border-dashed border-gold/20 p-4 opacity-40 md:p-6"
      style={{
        background: "linear-gradient(135deg, #0c1f40cc, #1e40af33)",
        boxShadow: "inset 4px 0 0 #3b82f6",
      }}
    >
      <span className="absolute right-4 top-4 text-xl" aria-hidden>
        🔒
      </span>
      <div className="flex flex-col gap-6 pr-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-wrap items-start gap-4">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/40 font-heading text-lg font-bold text-gold"
            style={{ background: "#0a0e18" }}
          >
            {number}
          </div>
          <div>
            <p className="break-words font-arabic text-[28px] leading-tight text-gold md:text-[32px]" dir="rtl">
              {arabic}
            </p>
            <p className="mt-1 font-heading text-sm text-parchment">{english}</p>
            <p className="mt-3 max-w-md font-body text-[13px] leading-relaxed text-parchment/60">{description}</p>
          </div>
        </div>
      </div>
      <p className="mt-6 text-center font-heading text-sm text-parchment/50">{unlockHint}</p>
    </article>
  );
}
