type Grade = "sahih" | "hasan" | "daif";

type SourceBadgeProps = {
  source: string;
  bookNumber: string;
  grade: Grade;
};

const gradeStyles: Record<
  Grade,
  { bar: string; label: string }
> = {
  sahih: {
    bar: "border-emerald-600/80 bg-emerald-950/50 text-emerald-100",
    label: "bg-emerald-700/90 text-emerald-50",
  },
  hasan: {
    bar: "border-amber-600/80 bg-amber-950/40 text-amber-100",
    label: "bg-amber-700/90 text-amber-50",
  },
  daif: {
    bar: "border-red-600/80 bg-red-950/50 text-red-100",
    label: "bg-red-800/90 text-red-50",
  },
};

const gradeLabel: Record<Grade, string> = {
  sahih: "Sahih",
  hasan: "Hasan",
  daif: "Da'if",
};

export default function SourceBadge({ source, bookNumber, grade }: SourceBadgeProps) {
  const s = gradeStyles[grade];
  return (
    <div
      className={`flex flex-wrap items-center gap-2 rounded-md border px-3 py-2 text-xs ${s.bar}`}
      role="group"
      aria-label={`Source ${source}, ${bookNumber}, grade ${gradeLabel[grade]}`}
    >
      <span className="min-w-0 font-semibold">{source}</span>
      <span className="text-[0.7rem] opacity-90">{bookNumber}</span>
      <span className={`inline-flex shrink-0 items-center gap-1 rounded px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide ${s.label}`}>
        {grade === "daif" ? <span aria-hidden>⚠️</span> : null}
        {gradeLabel[grade]}
      </span>
    </div>
  );
}
