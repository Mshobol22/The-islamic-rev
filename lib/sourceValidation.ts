import { RelatedHadith } from "@/data/types";

export type StrictHadithMeta = Pick<RelatedHadith, "source" | "bookNumber" | "narratorChain">;

export function ensureHadithSourceMeta<T extends StrictHadithMeta>(hadith: T): T {
  return hadith;
}

export function hasCompleteHadithMeta(hadith: Partial<StrictHadithMeta>): hadith is StrictHadithMeta {
  return !!hadith.source && !!hadith.bookNumber && !!hadith.narratorChain;
}
