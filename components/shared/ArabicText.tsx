const sizePx = { sm: 20, md: 28, lg: 36, xl: 48 } as const;

type ArabicTextProps = {
  text: string;
  size: keyof typeof sizePx;
  className?: string;
};

export default function ArabicText({ text, size, className = "" }: ArabicTextProps) {
  return (
    <p
      dir="rtl"
      className={`text-right font-arabic text-parchment ${className}`}
      style={{ fontFamily: "Amiri, serif", fontSize: sizePx[size] }}
    >
      {text}
    </p>
  );
}
