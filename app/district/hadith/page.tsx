"use client";

import Link from "next/link";
import { useGameStore } from "@/store/useGameStore";
import GeometricBackground from "@/components/shared/GeometricBackground";

function hexToRgba(hex: string, alpha: number): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

type HadithCity = {
  id: string;
  city: string;
  cityArabic: string;
  scholar: string;
  scholarArabic: string;
  title: string;
  titleArabic: string;
  collection: string;
  collectionArabic: string;
  description: string;
  fact: string;
  era: string;
  origin: string;
  unlocked: boolean;
  comingSoon: boolean;
  accentColor: string;
};

const HADITH_CITIES: HadithCity[] = [
  {
    id: "bukhara",
    city: "Bukhara",
    cityArabic: "بُخَارَى",
    scholar: "Imam Muhammad ibn Ismail al-Bukhari",
    scholarArabic: "الإمامُ مُحَمَّدُ بْنُ إِسْمَاعِيلَ الْبُخَارِيّ",
    title: "Amir al-Mu'minin fil-Hadith",
    titleArabic: "أَمِيرُ الْمُؤْمِنِينَ فِي الْحَدِيث",
    collection: "Sahih al-Bukhari",
    collectionArabic: "صَحِيحُ الْبُخَارِيّ",
    description:
      "The most authentic book after the Quran according to the consensus of the scholars. Imam al-Bukhari examined over 600,000 narrations and selected 7,275 hadiths after rigorous authentication.",
    fact: "Imam al-Bukhari would perform ghusl and pray 2 rak'at before recording every single hadith in his Sahih.",
    era: "194–256 AH / 810–870 CE",
    origin: "Bukhara, Khorasan (modern Uzbekistan)",
    unlocked: true,
    comingSoon: false,
    accentColor: "#2dd4bf",
  },
  {
    id: "nishapur",
    city: "Nishapur",
    cityArabic: "نَيْسَابُور",
    scholar: "Imam Muslim ibn al-Hajjaj",
    scholarArabic: "الإمامُ مُسْلِمُ بْنُ الْحَجَّاج",
    title: "Imam of Hadith Criticism",
    titleArabic: "إِمَامُ نَقْدِ الْحَدِيث",
    collection: "Sahih Muslim",
    collectionArabic: "صَحِيحُ مُسْلِم",
    description:
      "The second of the two most authentic hadith collections. Imam Muslim's methodology focused on the consistency of the chain — he accepted only hadiths whose narrators met each other with certainty.",
    fact: "Imam Muslim met Imam al-Bukhari and said: 'Let me kiss your feet, O teacher of teachers and master of hadith scholars.'",
    era: "204–261 AH / 820–875 CE",
    origin: "Nishapur, Khorasan (modern Iran)",
    unlocked: true,
    comingSoon: false,
    accentColor: "#60a5fa",
  },
  {
    id: "madinah-hadith",
    city: "Al-Madinah",
    cityArabic: "الْمَدِينَةُ الْمُنَوَّرَة",
    scholar: "Imam Malik ibn Anas",
    scholarArabic: "الإمامُ مَالِكُ بْنُ أَنَس",
    title: "Imam of the Abode of Hijra",
    titleArabic: "إِمَامُ دَارِ الْهِجْرَة",
    collection: "Al-Muwatta'",
    collectionArabic: "الْمُوَطَّأ",
    description:
      "The earliest surviving hadith collection. Imam Malik compiled the living practice of the people of Madinah — those closest in time and place to the Prophet ﷺ.",
    fact: "Imam Malik refused to ride an animal in Madinah out of respect for the Prophet ﷺ, saying: 'I am too shy to tread with my animal's hoof the earth where the Messenger of Allah ﷺ is buried.'",
    era: "93–179 AH / 711–795 CE",
    origin: "Al-Madinah al-Munawwarah",
    unlocked: false,
    comingSoon: true,
    accentColor: "#C9922A",
  },
  {
    id: "baghdad-hadith",
    city: "Baghdad",
    cityArabic: "بَغْدَاد",
    scholar: "Imam Ahmad ibn Hanbal",
    scholarArabic: "الإمامُ أَحْمَدُ بْنُ حَنْبَل",
    title: "Imam of Ahl al-Sunnah",
    titleArabic: "إِمَامُ أَهْلِ السُّنَّة",
    collection: "Musnad Ahmad",
    collectionArabic: "مُسْنَدُ أَحْمَد",
    description:
      "The largest musnad collection, containing over 27,000 hadiths. Imam Ahmad is legendary not only for his scholarship but for his steadfastness during the trial of the Mu'tazila — he was flogged but never abandoned the truth.",
    fact: "Imam Ahmad memorised one million hadiths according to his student Abu Zur'ah. When asked about a ruling, he would only answer after checking the hadith collections first.",
    era: "164–241 AH / 780–855 CE",
    origin: "Baghdad, Iraq",
    unlocked: false,
    comingSoon: true,
    accentColor: "#a78bfa",
  },
  {
    id: "basra",
    city: "Sijistan / Basra",
    cityArabic: "سِجِسْتَان",
    scholar: "Imam Abu Dawud al-Sijistani",
    scholarArabic: "الإمامُ أَبُو دَاوُدَ السِّجِسْتَانِيّ",
    title: "Master of Fiqh al-Hadith",
    titleArabic: "إِمَامُ فِقْهِ الْحَدِيث",
    collection: "Sunan Abu Dawud",
    collectionArabic: "سُنَنُ أَبِي دَاوُد",
    description:
      "Focused especially on hadiths related to Islamic law and practice. Imam Abu Dawud examined 500,000 hadiths and selected 4,800 for his Sunan — the most fiqh-oriented of the six major collections.",
    fact: "Imam Abu Dawud said: 'I wrote down 500,000 hadiths of the Prophet ﷺ, then I selected from them these 4,800 which are sufficient for a man's religion.'",
    era: "202–275 AH / 817–889 CE",
    origin: "Sijistan (modern Afghanistan/Pakistan)",
    unlocked: false,
    comingSoon: true,
    accentColor: "#34d399",
  },
  {
    id: "tirmidh",
    city: "Tirmidh",
    cityArabic: "تِرْمِذ",
    scholar: "Imam al-Tirmidhi",
    scholarArabic: "الإمامُ التِّرْمِذِيّ",
    title: "Imam of Hadith Grading",
    titleArabic: "إِمَامُ تَصْنِيفِ الْحَدِيث",
    collection: "Jami' al-Tirmidhi",
    collectionArabic: "جَامِعُ التِّرْمِذِيّ",
    description:
      "The first collection to systematically grade every hadith as Sahih, Hasan, or Da'if. Imam al-Tirmidhi was a student of Imam al-Bukhari and pioneered the science of hadith classification that we still use today.",
    fact: "Imam al-Tirmidhi went blind in his later years — scholars say it was from the intensity of his weeping in worship and from the years of reading.",
    era: "209–279 AH / 824–892 CE",
    origin: "Tirmidh (modern Uzbekistan/Tajikistan)",
    unlocked: false,
    comingSoon: true,
    accentColor: "#f472b6",
  },
];

const SIX_BOOKS = [
  { col: "Sahih al-Bukhari", scholar: "al-Bukhari", sahihayn: true },
  { col: "Sahih Muslim", scholar: "Muslim", sahihayn: true },
  { col: "Sunan Abu Dawud", scholar: "Abu Dawud", sahihayn: false },
  { col: "Jami' al-Tirmidhi", scholar: "al-Tirmidhi", sahihayn: false },
  { col: "Sunan al-Nasa'i", scholar: "al-Nasa'i", sahihayn: false },
  { col: "Sunan Ibn Majah", scholar: "Ibn Majah", sahihayn: false },
];

export default function HadithDistrictPage() {
  const completedHalaqas = useGameStore((s) => s.completedHalaqas);

  return (
    <main className="relative min-h-screen" style={{ background: "#07090F" }} data-completions={completedHalaqas.length}>
      <style>{`
        @keyframes hadith-orb-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
        .hadith-scholar-orb {
          animation: hadith-orb-pulse 3s ease-in-out infinite;
        }
      `}</style>
      <GeometricBackground />

      <div className="relative z-10 mx-auto max-w-[900px] px-6 pb-24 pt-6">
        <Link
          href="/"
          className="mb-8 inline-flex min-h-[44px] items-center gap-1 font-heading text-sm text-gold hover:opacity-80"
        >
          ← Back to World Map
        </Link>

        <header className="mb-10 text-center">
          <h1 className="break-words font-arabic text-[34px] font-normal text-gold md:text-5xl" dir="rtl">
            مُدُنُ الْحَدِيث
          </h1>
          <p className="mt-3 font-heading text-[22px] tracking-[0.35em] text-parchment">CITIES OF HADITH</p>
          <p className="mx-auto mt-5 max-w-2xl font-body text-[15px] italic leading-relaxed text-parchment/60">
            Travel to the cities of the great hadith scholars. Sit in their circles. Study the authenticated narrations
            of the Prophet ﷺ.
          </p>
        </header>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {["📜 Hadith Sciences", "🔬 Rijal — Narrator Critique", "⚖️ Jarh wal-Ta'dil"].map((label) => (
            <span
              key={label}
              className="rounded-full border border-gold/50 px-4 py-2 font-heading text-[11px] uppercase tracking-[0.12em] text-parchment"
              style={{ background: "rgba(201, 146, 42, 0.2)" }}
            >
              {label}
            </span>
          ))}
        </div>

        <section
          className="mx-auto mb-12 max-w-[720px] overflow-hidden rounded-[14px] border border-teal-400/20 p-4 md:py-5 md:pl-6 md:pr-6"
          style={{
            background: "rgba(45,212,191,0.05)",
            borderLeftWidth: 4,
            borderLeftColor: "#2dd4bf",
          }}
        >
          <p className="font-heading text-[10px] tracking-widest text-teal-300/70">THE SCIENCE OF HADITH</p>
          <p className="mt-3 font-body text-[14px] leading-[1.9] text-parchment/70">
            The hadith sciences represent one of humanity&apos;s most sophisticated information verification systems.
            Every narration was traced back through a chain of narrators — each narrator&apos;s character, memory, and
            reliability examined with meticulous precision. This is the science that preserved the words and actions of
            the Prophet ﷺ across 1,400 years.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "600,000+ Hadiths examined by al-Bukhari alone",
              "6 Major Collections — Kutub al-Sittah",
              "1,400 years of preservation",
            ].map((t) => (
              <span
                key={t}
                className="rounded-full border border-teal-400/20 px-3 py-1 font-heading text-[11px] text-parchment/50"
                style={{ background: "#0a0c12" }}
              >
                {t}
              </span>
            ))}
          </div>
        </section>

        <p
          className="mb-6 text-center font-heading text-[11px] tracking-[0.35em] text-gold/50"
          style={{ letterSpacing: "4px" }}
        >
          THE CITIES OF KNOWLEDGE — SELECT A CITY
        </p>

        <div className="mb-14 space-y-4">
          {HADITH_CITIES.map((city) => {
            const ac = city.accentColor;
            const grad = `linear-gradient(135deg, ${hexToRgba(ac, 0.08)} 0%, rgba(0,0,0,0) 100%)`;

            if (city.unlocked && !city.comingSoon) {
              return (
                <article
                  key={city.id}
                  className="mb-4 rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-[3px] md:p-6"
                  style={{
                    background: grad,
                    borderColor: hexToRgba(ac, 0.2),
                    borderLeftWidth: 4,
                    borderLeftColor: ac,
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="font-heading text-lg text-parchment">{city.city}</h2>
                      <p className="break-words font-arabic text-[20px] text-gold" dir="rtl">
                        {city.cityArabic}
                      </p>
                    </div>
                    <span className="rounded border border-gold/60 px-2 py-1 font-heading text-[10px] uppercase tracking-wider text-gold">
                      UNLOCKED
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-4">
                    <div
                      className="hadith-scholar-orb h-[50px] w-[50px] shrink-0 rounded-full"
                      style={{
                        background: `radial-gradient(circle, ${hexToRgba(ac, 0.55)} 0%, transparent 70%)`,
                      }}
                      aria-hidden
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-body text-[15px] text-parchment/90">{city.scholar}</p>
                      <p className="mt-1 font-arabic text-base text-gold/80" dir="rtl">
                        {city.scholarArabic}
                      </p>
                      <p className="mt-1 font-body text-xs italic text-parchment/50">
                        {city.title} · {city.titleArabic}
                      </p>
                    </div>
                  </div>

                  <div
                    className="mt-3 rounded-[10px] border px-4 py-3"
                    style={{
                      background: hexToRgba(ac, 0.06),
                      borderColor: hexToRgba(ac, 0.15),
                    }}
                  >
                    <p className="font-heading text-[10px] tracking-widest" style={{ color: hexToRgba(ac, 0.85) }}>
                      PRIMARY COLLECTION
                    </p>
                    <div className="mt-2 flex flex-wrap items-start justify-between gap-3">
                      <span className="font-heading text-[13px] text-parchment/80">{city.collection}</span>
                      <span className="font-arabic text-base text-gold" dir="rtl">
                        {city.collectionArabic}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 font-body text-[13px] leading-[1.8] text-parchment/65">{city.description}</p>

                  <div
                    className="mt-3 rounded-r-lg border-l-[3px] py-2.5 pl-3.5 pr-3"
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      borderLeftColor: hexToRgba(ac, 0.3),
                    }}
                  >
                    <p className="font-heading text-[10px] tracking-widest" style={{ color: hexToRgba(ac, 0.6) }}>
                      💡 DID YOU KNOW?
                    </p>
                    <p className="mt-2 font-body text-xs italic leading-relaxed text-parchment/55">{city.fact}</p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="rounded-full border border-white/10 px-3 py-1 font-heading text-[10px] text-parchment/40">
                      📅 {city.era}
                    </span>
                    <span className="rounded-full border border-white/10 px-3 py-1 font-heading text-[10px] text-parchment/40">
                      📍 {city.origin}
                    </span>
                  </div>

                  <Link
                    href={`/district/hadith/${city.id}`}
                    className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-[10px] py-3 text-center font-heading text-[13px] tracking-wide text-[#07090F] transition-colors hover:brightness-110"
                    style={{ background: "#C9922A" }}
                  >
                    Enter {city.city} →
                  </Link>
                </article>
              );
            }

            return (
              <article
                key={city.id}
                className="mb-4 rounded-2xl border border-dashed p-4 opacity-45 md:p-6"
                style={{
                  background: grad,
                  borderColor: hexToRgba(ac, 0.2),
                  borderLeftWidth: 4,
                  borderLeftColor: ac,
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-heading text-lg text-parchment">{city.city}</h2>
                    <p className="break-words font-arabic text-[20px] text-gold" dir="rtl">
                      {city.cityArabic}
                    </p>
                  </div>
                  <span className="font-heading text-[10px] text-parchment/40">🔒 COMING SOON</span>
                </div>

                <div className="mt-4 flex flex-wrap gap-4 opacity-90">
                  <div
                    className="h-[50px] w-[50px] shrink-0 rounded-full"
                    style={{
                      background: `radial-gradient(circle, ${hexToRgba(ac, 0.35)} 0%, transparent 70%)`,
                    }}
                    aria-hidden
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-body text-[15px] text-parchment/70">{city.scholar}</p>
                    <p className="mt-1 font-arabic text-base text-gold/60" dir="rtl">
                      {city.scholarArabic}
                    </p>
                    <p className="mt-1 font-body text-xs italic text-parchment/40">
                      {city.title} · {city.titleArabic}
                    </p>
                  </div>
                </div>

                <div
                  className="mt-3 rounded-[10px] border px-4 py-3"
                  style={{
                    background: hexToRgba(ac, 0.04),
                    borderColor: hexToRgba(ac, 0.12),
                  }}
                >
                  <p className="font-heading text-[10px] tracking-widest text-parchment/35">PRIMARY COLLECTION</p>
                  <div className="mt-2 flex flex-wrap justify-between gap-2">
                    <span className="font-heading text-[13px] text-parchment/50">{city.collection}</span>
                    <span className="font-arabic text-sm text-gold/50" dir="rtl">
                      {city.collectionArabic}
                    </span>
                  </div>
                </div>

                <p className="mt-3 font-body text-[13px] leading-[1.8] text-parchment/50">{city.description}</p>

                <p className="mt-6 text-center font-body text-sm italic text-parchment/30">Coming Soon</p>
              </article>
            );
          })}
        </div>

        <section className="mb-10">
          <p className="mb-4 text-center font-heading text-[10px] tracking-[0.25em] text-gold/40">THE SIX MAJOR COLLECTIONS</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SIX_BOOKS.map((b) => (
              <div
                key={b.col}
                className="flex items-start gap-2 rounded-[10px] border border-gold/10 p-4 md:px-4 md:py-3"
                style={{ background: "rgba(255,255,255,0.02)" }}
              >
                <span
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                  style={{ background: b.sahihayn ? "#2dd4bf" : "#C9922A" }}
                  aria-hidden
                />
                <div>
                  <p className="font-heading text-xs text-parchment/70">{b.col}</p>
                  <p className="mt-0.5 font-body text-[11px] italic text-parchment/40">{b.scholar}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div
          className="mx-auto max-w-[600px] overflow-hidden rounded-[14px] border border-white/[0.06] p-4 text-center md:px-5 md:py-5"
          style={{ background: "rgba(255,255,255,0.02)" }}
        >
          <p className="font-body text-[13px] italic leading-[1.8] text-parchment/50">
            All hadith content in Cities of Hadith is sourced directly from the authenticated collections. Every
            narration includes its full source reference and authenticity grade. Weak (Da&apos;if) narrations are clearly
            labelled with warnings.
          </p>
          <p className="mt-4 font-arabic text-lg text-gold/25" dir="rtl">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
        </div>
      </div>
    </main>
  );
}
