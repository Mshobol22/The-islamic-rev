import { RelatedHadith } from "@/data/types";
import SourceBadge from "@/components/shared/SourceBadge";
import AuthenticityBanner from "./AuthenticityBanner";
import ArabicText from "@/components/shared/ArabicText";

export default function HadithCard({ hadith }: { hadith: RelatedHadith }) {
  return (
    <div className="space-y-3 rounded-lg border border-gold/30 bg-panel p-4">
      <ArabicText text={hadith.arabic} size="xl" />
      <p className="text-parchment">{hadith.translation}</p>
      <SourceBadge source={hadith.source} bookNumber={hadith.bookNumber} grade={hadith.grade} />
      <p className="text-[0.7rem] leading-relaxed text-parchment/75">{hadith.narratorChain}</p>
      <AuthenticityBanner grade={hadith.grade} />
      {hadith.gradeNote ? <p className="text-xs text-parchment/70">{hadith.gradeNote}</p> : null}
      <p className="text-sm text-gold-light">Connection: {hadith.connection}</p>
    </div>
  );
}
