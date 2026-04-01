import ArabicText from "@/components/shared/ArabicText";

export default function AyahDisplay({ arabic, transliteration, translation }: { arabic: string; transliteration: string; translation: string }) {
  return (
    <div className="space-y-4 text-center">
      <div className="flex justify-center">
        <div className="w-full max-w-4xl">
          <ArabicText text={arabic} size="xl" />
        </div>
      </div>
      <p className="italic text-gold-light">{transliteration}</p>
      <p className="text-parchment">{translation}</p>
    </div>
  );
}
