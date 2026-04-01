export interface ScholarCity {
  city: string;
  scholar: string;
  source: string;
  district: "hadith" | "tafsir";
}

export const scholars: ScholarCity[] = [
  { city: "Bukhara", scholar: "Imam Muhammad ibn Ismail al-Bukhari", source: "Sahih al-Bukhari", district: "hadith" },
  { city: "Nishapur", scholar: "Imam Muslim ibn al-Hajjaj", source: "Sahih Muslim", district: "hadith" },
  { city: "Al-Madinah", scholar: "Imam Malik ibn Anas", source: "Al-Muwatta'", district: "hadith" },
  { city: "Baghdad", scholar: "Imam Ahmad ibn Hanbal", source: "Musnad Ahmad", district: "hadith" },
  { city: "Basra/Sijistan", scholar: "Imam Abu Dawud", source: "Sunan Abu Dawud", district: "hadith" },
  { city: "Tirmidh", scholar: "Imam al-Tirmidhi", source: "Jami' al-Tirmidhi", district: "hadith" },
  { city: "Damascus", scholar: "Ibn Kathir", source: "Tafsir Ibn Kathir", district: "tafsir" },
  { city: "Amol/Baghdad", scholar: "Imam al-Tabari", source: "Tafsir al-Tabari", district: "tafsir" },
  { city: "Cordoba", scholar: "Imam al-Qurtubi", source: "Al-Jami' li-Ahkam al-Quran", district: "tafsir" },
  { city: "Unayzah", scholar: "Imam al-Sa'di", source: "Taysir al-Karim al-Rahman", district: "tafsir" },
];
