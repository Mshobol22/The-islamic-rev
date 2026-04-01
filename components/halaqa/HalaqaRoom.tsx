"use client";
import { AyahLesson } from "@/data/types";
import ScholarLight from "@/components/shared/ScholarLight";
import GoldButton from "@/components/shared/GoldButton";
import { useHalaqaStore, HalaqaPhase } from "@/store/useHalaqaStore";

const labels: Record<HalaqaPhase, string> = {
  tilawa: "📖 Tilawa",
  bayan: "⚖️ Bayan",
  hadith: "📜 Hadith",
  fawaid: "💡 Fawa'id",
};

export default function HalaqaRoom({ lesson, children }: { lesson: AyahLesson; children: React.ReactNode }) {
  const { unlocked, current, goTo } = useHalaqaStore();
  return (
    <div className="relative rounded-xl border border-gold/40 bg-panel/90 p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-heading text-xl text-gold-light">Halaqa: {lesson.surahName} - Ayah {lesson.ayahNumber}</h2>
          <p className="font-arabic text-parchment">{lesson.surahNameArabic}</p>
        </div>
        <ScholarLight name="Scholar Light" nameArabic="عِلْمٌ مُوَثَّقٌ" size="sm" />
      </div>
      <div className="mb-5 flex gap-2">
        {(Object.keys(labels) as HalaqaPhase[]).map((phase) => (
          <GoldButton key={phase} disabled={!unlocked[phase]} onClick={() => goTo(phase)}>
            {labels[phase]} {current === phase ? "•" : ""}
          </GoldButton>
        ))}
      </div>
      <div className="relative min-h-[300px] rounded-lg border border-gold/20 bg-background/50 p-4">{children}</div>
    </div>
  );
}
