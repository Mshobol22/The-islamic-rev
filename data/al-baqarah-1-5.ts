import { AyahLesson } from "./types";

export const alBaqarahOneToFive: AyahLesson[] = [1,2,3,4,5].map((ayah) => ({
  surahNumber: 2,
  surahName: "Al-Baqarah",
  surahNameArabic: "الْبَقَرَةُ",
  ayahNumber: ayah,
  arabic: "قيد الإعداد العلمي لهذا الدرس",
  transliteration: "Under preparation",
  translation: "This lesson is under authenticated curation.",
  translationSource: "Pending verified source insertion",
  words: [], hadiths: [], asbabNuzul: [], fawaid: [],
  xpGrammar: 30, xpHadith: 25, xpNuzul: 20, xpFawaid: 25,
}));
