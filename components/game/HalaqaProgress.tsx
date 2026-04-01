"use client";
import { useHalaqaStore } from "@/store/useHalaqaStore";

export default function HalaqaProgress() {
  const unlocked = useHalaqaStore((s) => s.unlocked);
  const entries = Object.entries(unlocked);
  return (
    <div className="flex gap-2 text-xs">
      {entries.map(([phase, ok]) => (
        <span key={phase} className={`rounded px-2 py-1 ${ok ? "bg-gold/20 text-gold-light" : "bg-white/5 text-parchment/50"}`}>
          {phase}
        </span>
      ))}
    </div>
  );
}
