import { create } from 'zustand';
import type { BetType } from '@/types';

interface BetStoreState {
  selectedRaceId: string | null;
  selectedBetType: BetType | null;
  setSelectedRaceId: (raceId: string) => void;
  setSelectedBetType: (betType: BetType) => void;
  clearBetSelection: () => void;
}

export const useBetStore = create<BetStoreState>((set) => ({
  selectedRaceId: null,
  selectedBetType: null,
  setSelectedRaceId: (raceId) =>
    set((state) =>
      state.selectedRaceId === raceId
        ? { selectedRaceId: raceId }
        : { selectedRaceId: raceId, selectedBetType: null },
    ),
  setSelectedBetType: (betType) => set({ selectedBetType: betType }),
  clearBetSelection: () => set({ selectedRaceId: null, selectedBetType: null }),
}));
