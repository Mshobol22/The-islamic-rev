"use client";
import { useEffect } from "react";
import { useGameStore } from "@/store/useGameStore";

export default function StreakTracker() {
  const streak = useGameStore((s) => s.streak);
  const checkAndUpdateStreak = useGameStore((s) => s.checkAndUpdateStreak);
  useEffect(() => checkAndUpdateStreak(), [checkAndUpdateStreak]);
  return <div className="text-sm text-parchment">🔥 Streak: {streak}</div>;
}
