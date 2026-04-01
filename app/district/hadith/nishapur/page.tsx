"use client";

import Link from "next/link";
import { useState } from "react";
import GeometricBackground from "@/components/shared/GeometricBackground";

function hexToRgba(hex: string, alpha: number): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

const CITY = {
  id: "nishapur",
  city: "Nishapur",
  cityArabic: "نَيْسَابُور",
  scholar: "Imam Muslim ibn al-Hajjaj",
  scholarArabic: "الإمامُ مُسْلِمُ بْنُ الْحَجَّاج",
  title: "Imam of Hadith Criticism",
  titleArabic: "إِمَامُ نَقْدِ الْحَدِيث",
  collection: "Sahih Muslim",
  collectionArabic: "صَحِيحُ مُسْلِم",
  accentColor: "#60a5fa",
  era: "204–261 AH / 820–875 CE",
  origin: "Nishapur, Khorasan (modern Iran)",
  bio: `Muslim ibn al-Hajjaj was born in 204 AH in Nishapur. He traveled to Iraq, Hijaz, Syria, and Egypt in pursuit of hadith. He studied under Imam al-Bukhari, Imam Ahmad ibn Hanbal, and other masters of the age. He examined 300,000 narrations and selected approximately 4,000 unique hadiths for his Sahih — arranged with extraordinary legal and thematic precision.`,
  methodology: `Imam Muslim's distinguishing approach was his focus on the CONSISTENCY of the chain — ensuring narrators in a chain shared the same time, place, and verified contact. He also pioneered systematic grouping of all chains for a single hadith together, allowing scholars to compare variants. His introduction to Sahih Muslim remains a foundational text in hadith sciences.`,
};

const HADITHS = [
  {
    arabic: `قَسَمْتُ الصَّلَاةَ بَيْنِي وَبَيْنَ عَبْدِي نِصْفَيْنِ، وَلِعَبْدِي مَا سَأَلَ. فَإِذَا قَالَ الْعَبْدُ: الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ، قَالَ اللَّهُ تَعَالَى: حَمِدَنِي عَبْدِي`,
    translation: `Allah says: "I have divided the prayer between Myself and My servant into two halves, and My servant shall have what he asks for. When the servant says: 'Al-hamdu lillahi rabbi l-alamin,' Allah says: 'My servant has praised Me.'"`,
    source: "Sahih Muslim",
    bookNumber: "Book 4, Hadith 395",
    narrator: "Narrated by Abu Hurayrah (رضي الله عنه)",
    grade: "sahih" as const,
    gradeNote:
      "One of the most important hadiths in all of Quranic commentary. A Hadith Qudsi — Allah speaks in the first person. No dispute on its authenticity.",
    lesson: `When you say الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ in your prayer right now, Allah responds: 'My servant has praised Me.' This is not a one-way recitation. It is a live conversation. Every prayer you pray is an audience with Allah.`,
    relevance:
      "Direct Quranic connection: This hadith is THE commentary on Al-Fatihah itself — Allah explains the meaning of the surah directly. It is studied in the Grammar Halaqa of every ayah.",
  },
  {
    arabic: `إِنَّ اللَّهَ خَلَقَ الرَّحْمَةَ يَوْمَ خَلَقَهَا مِئَةَ رَحْمَةٍ، فَأَمْسَكَ عِنْدَهُ تِسْعًا وَتِسْعِينَ رَحْمَةً، وَأَرْسَلَ فِي خَلْقِهِ كُلِّهِمْ رَحْمَةً وَاحِدَةً`,
    translation: `"Allah created mercy on the day He created it as one hundred mercies. He kept ninety-nine with Himself and sent one mercy among all His creation. It is because of that one mercy that creatures are merciful to one another."`,
    source: "Sahih Muslim",
    bookNumber: "Book 50, Hadith 2752",
    narrator: "Narrated by Abu Hurayrah (رضي الله عنه)",
    grade: "sahih" as const,
    gradeNote: "Muttafaq alayh — agreed upon by both Bukhari and Muslim.",
    lesson: `All the mercy in this world — every act of kindness, every parent's love, every moment of compassion between strangers — is ONE portion out of one hundred. Ninety-nine portions are reserved for the Day of Judgment. الرَّحْمَٰنِ الرَّحِيمِ is the promise of what is still to come.`,
    relevance:
      "Al-Fatihah connection: Direct commentary on الرَّحْمَٰنِ الرَّحِيمِ (Ayah 3). We recite two names of mercy — this hadith reveals the full magnitude of what those names contain.",
  },
  {
    arabic: `احْرِصْ عَلَى مَا يَنْفَعُكَ، وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجَزْ`,
    translation: `"Be eager for what benefits you, seek help from Allah, and do not give up."`,
    source: "Sahih Muslim",
    bookNumber: "Book 33, Hadith 2664",
    narrator: "Narrated by Abu Hurayrah (رضي الله عنه)",
    grade: "sahih" as const,
    gradeNote: "Sahih Muslim, no dispute. One of the most comprehensive pieces of prophetic advice in a single sentence.",
    lesson: `Three commands that contain an entire life philosophy: be eager (personal effort), seek Allah's help (tawakkul), do not give up (sabr). The Prophet ﷺ combined action AND reliance — not one or the other. This is the meaning of وَإِيَّاكَ نَسْتَعِينُ in practice.`,
    relevance:
      "Al-Fatihah connection: Direct commentary on وَإِيَّاكَ نَسْتَعِينُ (Ayah 5). Seeking help from Allah does not mean passivity — it means combining effort with reliance.",
  },
];

export default function NishapurHadithCityPage() {
  const [reflectionDone, setReflectionDone] = useState(false);
  const ac = CITY.accentColor;

  return (
    <main className="relative min-h-screen" style={{ background: "#07090F" }}>
      <style>{`
        @keyframes city-orb-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
        .city-scholar-orb {
          animation: city-orb-pulse 3s ease-in-out infinite;
        }
      `}</style>
      <GeometricBackground />

      <div className="relative z-10 mx-auto max-w-[860px] px-4 pb-24 pt-6">
        <div className="mx-auto max-w-[760px]">
          <Link href="/district/hadith" className="mb-8 inline-flex items-center gap-1 font-heading text-sm text-gold hover:opacity-80">
            ← Back to Cities of Hadith
          </Link>

          <header className="mb-10 text-center">
            <h1 className="font-arabic text-[48px] font-normal text-gold" dir="rtl">
              {CITY.cityArabic}
            </h1>
            <p className="mt-3 font-heading text-[22px] tracking-[0.35em] text-parchment">{CITY.city.toUpperCase()}</p>
            <p className="mt-3 font-body text-[14px] italic text-parchment/60">The city of {CITY.scholar}</p>
          </header>

          <section
            className="mx-auto mb-12 max-w-[720px] rounded-[18px] border p-7"
            style={{
              background: `linear-gradient(135deg, ${hexToRgba(ac, 0.08)}, ${hexToRgba(ac, 0.03)})`,
              borderColor: hexToRgba(ac, 0.2),
              borderLeftWidth: 4,
              borderLeftColor: ac,
            }}
          >
            <div className="flex flex-wrap gap-5">
              <div
                className="city-scholar-orb h-20 w-20 shrink-0 rounded-full"
                style={{
                  background: `radial-gradient(circle, ${hexToRgba(ac, 0.6)} 0%, transparent 70%)`,
                }}
                aria-hidden
              />
              <div className="min-w-0 flex-1">
                <p className="font-body text-lg text-parchment/90">{CITY.scholar}</p>
                <p className="mt-1 font-arabic text-[20px] text-gold" dir="rtl">
                  {CITY.scholarArabic}
                </p>
                <p className="mt-2 font-body text-[13px] italic text-parchment/50">
                  {CITY.title} · <span className="font-arabic text-sm text-gold/60" dir="rtl">{CITY.titleArabic}</span>
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/10 px-3 py-1 font-heading text-[10px] text-parchment/40">
                    📅 {CITY.era}
                  </span>
                  <span className="rounded-full border border-white/10 px-3 py-1 font-heading text-[10px] text-parchment/40">
                    📍 {CITY.origin}
                  </span>
                </div>
              </div>
            </div>

            <hr className="my-6 border-gold/10" />

            <div>
              <p className="font-heading text-[10px] tracking-widest" style={{ color: hexToRgba(ac, 0.6) }}>
                BIOGRAPHY
              </p>
              <p className="mt-2 font-body text-[14px] leading-[1.9] text-parchment/70">{CITY.bio}</p>
            </div>

            <div
              className="mt-4 rounded-r-[10px] border-l-[3px] py-3.5 pl-4 pr-4"
              style={{
                background: hexToRgba(ac, 0.08),
                borderLeftColor: hexToRgba(ac, 0.4),
              }}
            >
              <p className="font-heading text-[10px] tracking-widest" style={{ color: hexToRgba(ac, 0.6) }}>
                METHODOLOGY
              </p>
              <p className="mt-2 font-body text-[13px] leading-[1.8] text-parchment/65">{CITY.methodology}</p>
            </div>

            <div
              className="mt-4 rounded-[10px] border px-[18px] py-3.5"
              style={{
                background: hexToRgba(ac, 0.04),
                borderColor: hexToRgba(ac, 0.13),
              }}
            >
              <p className="font-heading text-[10px] tracking-widest" style={{ color: hexToRgba(ac, 0.6) }}>
                PRIMARY COLLECTION
              </p>
              <div className="mt-2 flex flex-wrap items-start justify-between gap-3">
                <span className="font-heading text-[15px] text-parchment/85">{CITY.collection}</span>
                <span className="font-arabic text-[20px] text-gold" dir="rtl">
                  {CITY.collectionArabic}
                </span>
              </div>
            </div>
          </section>

          <p
            className="mb-2 text-center font-heading text-[10px] tracking-[0.35em] text-gold/50"
            style={{ letterSpacing: "4px" }}
          >
            SELECTED HADITHS FROM {CITY.collection.toUpperCase()}
          </p>
          <p className="mb-8 text-center font-body text-[11px] italic text-parchment/35">
            All narrations below are from this collection with full source references
          </p>

          <div className="mb-12 space-y-4">
            {HADITHS.map((hadith, idx) => (
              <article
                key={idx}
                className="mb-4 rounded-2xl border p-6"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  borderColor: hexToRgba(ac, 0.15),
                  borderLeftWidth: 4,
                  borderLeftColor: "#22c55e",
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-block rounded-full border border-emerald-500/50 bg-emerald-500/15 px-2.5 py-1 font-heading text-[10px] text-emerald-400">
                      SAHIH صَحِيح
                    </span>
                    <p className="mt-2 font-body text-[11px] text-parchment/45">
                      {hadith.source} · {hadith.bookNumber}
                    </p>
                  </div>
                  <p className="max-w-[240px] font-body text-xs italic text-parchment/50">{hadith.narrator}</p>
                </div>

                <div
                  className="mt-4 rounded-xl border border-gold/15 px-[22px] py-[18px] text-center"
                  style={{ background: "rgba(201,146,42,0.05)" }}
                >
                  <p className="whitespace-pre-line font-arabic text-[26px] leading-[2.1] text-gold" dir="rtl">
                    {hadith.arabic}
                  </p>
                </div>

                <div className="mt-3.5">
                  <p className="font-heading text-[10px] tracking-widest text-gold/40">TRANSLATION</p>
                  <p className="mt-2 font-body text-[15px] leading-[1.8] text-parchment/80">{hadith.translation}</p>
                </div>

                <div
                  className="mt-3 rounded-r-lg border-l-[3px] py-2.5 pl-3.5 pr-3"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    borderLeftColor: "rgba(34,197,94,0.25)",
                  }}
                >
                  <p className="font-heading text-[10px] tracking-widest text-emerald-500/60">AUTHENTICITY</p>
                  <p className="mt-2 font-body text-[11px] italic text-parchment/50">{hadith.gradeNote}</p>
                </div>

                <div
                  className="mt-3 rounded-[10px] border px-[18px] py-3.5"
                  style={{
                    background: hexToRgba(ac, 0.08),
                    borderColor: hexToRgba(ac, 0.1),
                  }}
                >
                  <p className="font-heading text-[10px] tracking-widest" style={{ color: hexToRgba(ac, 0.6) }}>
                    💡 LESSON
                  </p>
                  <p className="mt-2 font-body text-[13px] leading-[1.8] text-parchment/70">{hadith.lesson}</p>
                </div>

                <div
                  className="mt-2.5 rounded-r-lg border-l-[3px] py-2.5 pl-3.5 pr-3"
                  style={{
                    background: "rgba(167,139,250,0.05)",
                    borderLeftColor: "rgba(167,139,250,0.25)",
                  }}
                >
                  <p className="font-heading text-[10px] tracking-widest text-violet-400/60">📖 QURAN CONNECTION</p>
                  <p className="mt-2 font-body text-xs italic leading-[1.7] text-parchment/55">{hadith.relevance}</p>
                </div>
              </article>
            ))}
          </div>

          <section
            className="mx-auto mb-8 max-w-[680px] rounded-2xl border border-gold/20 px-6 py-6 text-center"
            style={{ background: "rgba(201,146,42,0.04)" }}
          >
            <p className="font-arabic text-[26px] font-normal text-gold" dir="rtl">
              تَأَمَّل
            </p>
            <p className="mx-auto mt-4 max-w-lg font-body text-[15px] leading-[1.8] text-parchment/80">
              Having studied these narrations from {CITY.collection} — what is one lesson you will carry with you from
              this city?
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
                <p className="font-arabic text-xl text-emerald-400" dir="rtl">
                  جَزَاكَ اللَّهُ خَيْرًا
                </p>
                <Link
                  href="/district/hadith"
                  className="mx-auto block w-full max-w-md rounded-lg py-3 text-center font-heading text-sm font-semibold text-[#07090F]"
                  style={{ background: "#C9922A" }}
                >
                  Return to Cities of Hadith
                </Link>
              </div>
            )}
          </section>

          <div className="flex items-center justify-between font-heading text-xs text-gold">
            <Link href="/district/hadith" className="hover:underline">
              ← Cities of Hadith
            </Link>
            <Link href="/progress" className="hover:underline">
              My Progress →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
