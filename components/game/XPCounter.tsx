"use client";
import { selectLevelTitle, useGameStore } from "@/store/useGameStore";

export default function XPCounter() {
  const xp = useGameStore((s) => s.xp);
  const level = useGameStore(selectLevelTitle);
  return <div className="text-sm text-gold-light">XP: {xp} | {level.english} ({level.arabic})</div>;
}
