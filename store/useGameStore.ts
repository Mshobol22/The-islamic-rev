"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type LevelTitle = { english: string; arabic: string };

function localDayKey(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function calendarDaysBetween(prevDay: string, todayDay: string): number {
  const prev = new Date(`${prevDay}T12:00:00`);
  const today = new Date(`${todayDay}T12:00:00`);
  return Math.round((today.getTime() - prev.getTime()) / 86_400_000);
}

export function selectLevel(s: { xp: number }): number {
  return Math.floor(s.xp / 100) + 1;
}

export function selectLevelTitle(s: { xp: number }): LevelTitle {
  const level = selectLevel(s);
  if (level >= 10) return { english: "Imam", arabic: "إِمَام" };
  if (level >= 7) return { english: "Alim", arabic: "عَالِم" };
  if (level >= 4) return { english: "Faqih", arabic: "فَقِيه" };
  if (level >= 2) return { english: "Talib al-Ilm", arabic: "طَالِبُ الْعِلْم" };
  return { english: "Talib", arabic: "طَالِب" };
}

type GameState = {
  xp: number;
  streak: number;
  lastOpenedDate: string | null;
  completedHalaqas: string[];
  unlockedDistricts: string[];
  addXP: (amount: number) => void;
  completeHalaqa: (id: string) => void;
  unlockDistrict: (id: string) => void;
  checkAndUpdateStreak: () => void;
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      xp: 0,
      streak: 0,
      lastOpenedDate: null,
      completedHalaqas: [],
      unlockedDistricts: ["nahw"],
      addXP: (amount) => set((s) => ({ xp: s.xp + amount })),
      completeHalaqa: (id) =>
        set((s) => {
          if (s.completedHalaqas.includes(id)) return s;
          return { completedHalaqas: [...s.completedHalaqas, id] };
        }),
      unlockDistrict: (id) =>
        set((s) => {
          if (s.unlockedDistricts.includes(id)) return s;
          return { unlockedDistricts: [...s.unlockedDistricts, id] };
        }),
      checkAndUpdateStreak: () => {
        const today = localDayKey();
        const prev = get().lastOpenedDate;
        if (prev === null) {
          set({ streak: 1, lastOpenedDate: today });
          return;
        }
        if (prev === today) {
          set({ lastOpenedDate: today });
          return;
        }
        const diff = calendarDaysBetween(prev, today);
        if (diff === 1) {
          set({ streak: get().streak + 1, lastOpenedDate: today });
        } else {
          set({ streak: 1, lastOpenedDate: today });
        }
      },
    }),
    {
      name: "islamic-rev-game",
      version: 1,
      partialize: (s) => ({
        xp: s.xp,
        streak: s.streak,
        lastOpenedDate: s.lastOpenedDate,
        completedHalaqas: s.completedHalaqas,
        unlockedDistricts: s.unlockedDistricts,
      }),
      migrate: (persisted, fromVersion) => {
        if (fromVersion !== 0) return persisted as never;
        const p = persisted as Record<string, unknown> | null | undefined;
        if (!p || typeof p !== "object") return persisted as never;
        const next: Record<string, unknown> = { ...p };
        if ("lastLoginDay" in next && !("lastOpenedDate" in next)) {
          next.lastOpenedDate = next.lastLoginDay;
        }
        delete next.lastLoginDay;
        delete next.seals;
        return next as never;
      },
    }
  )
);
