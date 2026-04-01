import { Faida } from "@/data/types";

export default function FaidaCard({ faida }: { faida: Faida }) {
  return (
    <div className="rounded-lg border border-gold/30 bg-panel p-4">
      <h4 className="font-heading text-gold-light">{faida.title}</h4>
      <p className="mt-1 text-parchment">{faida.body}</p>
      {faida.source ? <p className="mt-1 text-xs text-parchment/70">Source: {faida.source}</p> : null}
      <p className="mt-2 rounded bg-gold/10 px-3 py-2 text-sm text-gold-light">Action: {faida.actionPoint}</p>
    </div>
  );
}
