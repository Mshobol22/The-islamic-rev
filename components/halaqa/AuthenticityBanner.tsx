export default function AuthenticityBanner({ grade }: { grade: "sahih" | "hasan" | "daif" }) {
  if (grade !== "daif") return null;
  return (
    <div className="rounded border border-red-500/50 bg-red-950/30 px-3 py-2 text-sm text-red-100/95">
      Note: This narration has been graded as weak (Da&apos;if) by hadith scholars. It is included here for awareness. Do not use it as evidence for religious rulings.
    </div>
  );
}
