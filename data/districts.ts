import { District } from "./types";

export const districts: District[] = [
  { id: "nahw", name: "Madrasa al-Nahw", nameArabic: "مَدْرَسَةُ النَّحْوِ", description: "Arabic grammar, sarf, and balagha halaqas.", scholar: "Foundational Ulama", scholarTitle: "Grammar Masters", source: "Classical Nahw Primers", unlocked: true, position: { x: 48, y: 38 } },
  { id: "hadith", name: "Cities of Hadith", nameArabic: "مُدُنُ الْحَدِيثِ", description: "Travel to hadith cities and study authenticated narrations.", scholar: "Imams of Hadith", scholarTitle: "Guardians of Isnads", source: "Kutub al-Sittah + Musnad Ahmad", unlocked: true, position: { x: 68, y: 42 } },
  { id: "tafsir", name: "Cities of Tafsir", nameArabic: "مُدُنُ التَّفْسِيرِ", description: "City shells for tafsir scholars (V1 locked).", unlocked: false, position: { x: 30, y: 28 } },
  { id: "suq", name: "Suq al-Islami", nameArabic: "سُوقُ الْإِسْلَامِيِّ", description: "Marketplace fiqh district (coming soon).", unlocked: false, position: { x: 75, y: 62 } },
  { id: "zawiya", name: "Zawiya al-Ruh", nameArabic: "زَاوِيَةُ الرُّوحِ", description: "Spiritual purification district (coming soon).", unlocked: false, position: { x: 22, y: 60 } },
  { id: "sirah", name: "Dar al-Sirah", nameArabic: "دَارُ السِّيرَةِ", description: "Seerah events district (coming soon).", unlocked: false, position: { x: 50, y: 72 } },
];
