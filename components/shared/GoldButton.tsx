export default function GoldButton({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className="rounded-md border border-gold bg-gold/10 px-4 py-2 font-heading text-sm text-gold-light transition hover:bg-gold/20 disabled:opacity-50"
    >
      {children}
    </button>
  );
}
