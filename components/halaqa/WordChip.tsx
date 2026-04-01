export default function WordChip({ label, onClick }: { label: string; onClick?: () => void }) {
  return (
    <button onClick={onClick} className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 font-arabic text-parchment hover:bg-gold/20">
      {label}
    </button>
  );
}
