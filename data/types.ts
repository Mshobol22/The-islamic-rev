export type WordType =
  | "ism"
  | "fil"
  | "harf"
  | "rafa"
  | "nasb"
  | "jarr"
  | "jazm"
  | "mubtada"
  | "khabar"
  | "fail"
  | "mafulbih"
  | "sifah"
  | "mudaf"
  | "mudafilayh"
  | "istiara"
  | "tashbih"
  | "tibaq"
  | "ijaz"
  | "amr"
  | "nahi";

export type HadithGrade = "sahih" | "hasan" | "daif";

export interface QuranicWord {
  arabic: string;
  transliteration: string;
  translation: string;
  type: WordType;
  root?: string;
  verbForm?: string;
  irab: string;
  balaghaNote?: string;
}

export interface RelatedHadith {
  arabic: string;
  translation: string;
  source: string;
  bookNumber: string;
  narratorChain: string;
  grade: HadithGrade;
  gradeNote?: string;
  connection: string;
}

export interface AsbabNuzul {
  occasion: string;
  narrative: string;
  arabicSource?: string;
  source: string;
  isAuthenticated: boolean;
  authNote?: string;
}

export interface Faida {
  title: string;
  body: string;
  scholar?: string;
  source?: string;
  actionPoint: string;
}

export interface AyahLesson {
  surahNumber: number;
  surahName: string;
  surahNameArabic: string;
  ayahNumber: number;
  arabic: string;
  transliteration: string;
  translation: string;
  translationSource: string;
  words: QuranicWord[];
  hadiths: RelatedHadith[];
  asbabNuzul: AsbabNuzul[];
  fawaid: Faida[];
  xpGrammar: number;
  xpHadith: number;
  xpNuzul: number;
  xpFawaid: number;
}

export interface District {
  id: string;
  name: string;
  nameArabic: string;
  description: string;
  scholar?: string;
  scholarTitle?: string;
  source?: string;
  unlocked: boolean;
  position: { x: number; y: number };
}
