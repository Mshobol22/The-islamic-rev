"use client";
import { create } from "zustand";

export type HalaqaPhase = "tilawa" | "bayan" | "hadith" | "fawaid";

type HalaqaState = {
  unlocked: Record<HalaqaPhase, boolean>;
  current: HalaqaPhase;
  completePhase: (phase: HalaqaPhase) => void;
  goTo: (phase: HalaqaPhase) => void;
  reset: () => void;
};

const order: HalaqaPhase[] = ["tilawa", "bayan", "hadith", "fawaid"];

export const useHalaqaStore = create<HalaqaState>((set) => ({
  unlocked: { tilawa: true, bayan: false, hadith: false, fawaid: false },
  current: "tilawa",
  completePhase: (phase) => {
    const idx = order.indexOf(phase);
    set((state) => ({
      unlocked: {
        ...state.unlocked,
        [phase]: true,
        ...(order[idx + 1] ? { [order[idx + 1]]: true } : {}),
      },
      current: order[idx + 1] ?? phase,
    }));
  },
  goTo: (phase) => set((s) => (s.unlocked[phase] ? { current: phase } : s)),
  reset: () => set({ unlocked: { tilawa: true, bayan: false, hadith: false, fawaid: false }, current: "tilawa" }),
}));
