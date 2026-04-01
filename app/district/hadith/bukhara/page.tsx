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
  id: "bukhara",
  city: "Bukhara",
  cityArabic: "بُخَارَى",
  scholar: "Imam Muhammad ibn Ismail al-Bukhari",
  scholarArabic: "الإمامُ مُحَمَّدُ بْنُ إِسْمَاعِيلَ الْبُخَارِيّ",
  title: "Amir al-Mu'minin fil-Hadith",
  titleArabic: "أَمِيرُ الْمُؤْمِنِينَ فِي الْحَدِيث",
  collection: "Sahih al-Bukhari",
  collectionArabic: "صَحِيحُ الْبُخَارِيّ",
  accentColor: "#2dd4bf",
  era: "194–256 AH / 810–870 CE",
  origin: "Bukhara, Khorasan (modern Uzbekistan)",
  bio: `Muhammad ibn Ismail al-Bukhari was born in 194 AH in Bukhara. He began memorising hadith at age 11 and by 16 had memorised the books of Ibn al-Mubarak and Waki'. He traveled across the Islamic world — Iraq, Hijaz, Syria, Egypt — seeking hadith from over 1,000 scholars. He examined over 600,000 narrations and selected only 7,275 for his Sahih after applying the strictest criteria in history.`,
  methodology: `Al-Bukhari required that every narrator in a chain must have MET the narrator above them (not merely lived in the same era). This standard — called Liqa' — is stricter than any other imam's requirement. He would perform ghusl and pray 2 rak'at istikhara before recording each hadith.`,
};

const HADITHS = [
  {
    arabic: `إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى`,
    translation: `"Actions are only by intentions, and every person will have only what they intended."`,
    source: "Sahih al-Bukhari",
    bookNumber: "Book 1, Hadith 1",
    narrator: "Narrated by Umar ibn al-Khattab (رضي الله عنه)",
    grade: "sahih" as const,
    gradeNote:
      "The first hadith in Sahih al-Bukhari. Imam al-Shafi'i said this single hadith comprises one third of all knowledge.",
    lesson: `This was the very first hadith al-Bukhari placed in his collection — deliberately. Before any ruling, any practice, any science: intention. Every deed you do today is being weighed by what is in your heart, not merely what your hands do.`,
    relevance:
      "Al-Fatihah connection: Every recitation of Al-Fatihah in prayer requires niyyah (intention). Without it, the prayer is invalid. This hadith is the foundation of all worship.",
  },
  {
    arabic: `بُنِيَ الإِسْلَامُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلَاةِ، وَإِيتَاءِ الزَّكَاةِ، وَالْحَجِّ، وَصَوْمِ رَمَضَانَ`,
    translation: `"Islam is built on five: testifying there is no god but Allah and that Muhammad is the Messenger of Allah, establishing prayer, giving zakat, Hajj, and fasting Ramadan."`,
    source: "Sahih al-Bukhari",
    bookNumber: "Book 2, Hadith 8",
    narrator: "Narrated by Ibn Umar (رضي الله عنهما)",
    grade: "sahih" as const,
    gradeNote: "Muttafaq alayh — in both Bukhari and Muslim. One of the most fundamental hadiths in all of Islam.",
    lesson: `The five pillars are not five separate things — they are one structure. Remove one and the building weakens. Salah — which begins with Al-Fatihah — is the second pillar. It is the pillar that distinguishes the Muslim from the non-Muslim.`,
    relevance:
      "Al-Fatihah connection: Salah is the second pillar. Al-Fatihah is the pillar of Salah. There is no prayer without it — making it structurally central to Islam itself.",
  },
  {
    arabic: `مَنْ كَذَبَ عَلَيَّ مُتَعَمِّدًا فَلْيَتَبَوَّأْ مَقْعَدَهُ مِنَ النَّار`,
    translation: `"Whoever deliberately lies about me, let him take his seat in the Fire."`,
    source: "Sahih al-Bukhari",
    bookNumber: "Book 3, Hadith 110",
    narrator: "Narrated by Ali ibn Abi Talib (رضي الله عنه)",
    grade: "sahih" as const,
    gradeNote:
      "Narrated by over 60 companions — considered by scholars to approach the level of mutawatir (mass-transmitted). The most frequently cited warning in hadith scholarship.",
    lesson: `This is why the hadith scholars developed such rigorous sciences — narrator critique, chain analysis, text evaluation. Fabricating a hadith is not a minor sin. Al-Bukhari's life work was protecting the Sunnah from fabrication. This single warning drove the entire science.`,
    relevance: "This hadith is why every hadith in this app is sourced, referenced, and graded. The Prophet ﷺ warned us himself.",
  },
];

export default function BukharaHadithCityPage() {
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
