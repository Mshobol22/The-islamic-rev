import { AsbabNuzul } from "@/data/types";

export default function NuzulCard({ item }: { item: AsbabNuzul }) {
  return (
    <div className="space-y-2 rounded-lg border border-gold/30 bg-panel p-4">
      <h4 className="font-heading text-gold-light">{item.occasion}</h4>
      <p className="text-parchment">{item.narrative}</p>
      {item.arabicSource ? (
        <p className="font-arabic text-sm text-parchment/90">{item.arabicSource}</p>
      ) : null}
      <p className="text-xs text-parchment/70">Source: {item.source}</p>
      {item.authNote ? <p className="text-xs text-yellow-200">Note: {item.authNote}</p> : null}
    </div>
  );
}
