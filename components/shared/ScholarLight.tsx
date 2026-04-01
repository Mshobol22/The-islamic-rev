const sizeMap = { sm: 72, md: 104, lg: 136 } as const;

type ScholarLightProps = {
  name: string;
  nameArabic?: string;
  size?: keyof typeof sizeMap;
};

export default function ScholarLight({ name, nameArabic, size = "md" }: ScholarLightProps) {
  const dim = sizeMap[size];
  return (
    <div className="flex flex-col items-center">
      <div className="mb-3 text-center font-heading text-sm font-semibold tracking-wide text-gold-light">{name}</div>
      {nameArabic ? (
        <p className="mb-3 text-center font-arabic text-xs text-parchment/90" dir="rtl">
          {nameArabic}
        </p>
      ) : null}
      <div
        className="scholar-light-glow rounded-full"
        style={{
          width: dim,
          height: dim,
          background: "radial-gradient(circle, rgba(201,146,42,0.55) 0%, rgba(240,208,96,0.2) 42%, rgba(201,146,42,0) 72%)",
          boxShadow: "0 0 40px rgba(201,146,42,0.45), inset 0 0 24px rgba(240,208,96,0.15)",
        }}
        aria-hidden
      />
    </div>
  );
}
