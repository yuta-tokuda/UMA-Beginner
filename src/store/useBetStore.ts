import { create } from 'zustand';
import { dedupeHorseNumbers } from '@/lib/betSelection';
import { BET_TYPE_HORSE_COUNT, type BetType } from '@/types';

interface BetStoreState {
  selectedRaceId: string | null;
  selectedBetType: BetType | null;
  selectedHorseNumbers: number[];
  setSelectedRaceId: (raceId: string) => void;
  setSelectedBetType: (betType: BetType) => void;
  setSelectedHorseNumbers: (horseNumbers: number[]) => void;
  toggleHorseNumber: (horseNumber: number, maxCount: number) => void;
  clearBetSelection: () => void;
}

export const useBetStore = create<BetStoreState>((set) => ({
  selectedRaceId: null,
  selectedBetType: null,
  selectedHorseNumbers: [],
  setSelectedRaceId: (raceId) =>
    set((state) =>
      state.selectedRaceId === raceId
        ? { selectedRaceId: raceId }
        : {
            selectedRaceId: raceId,
            selectedBetType: null,
            selectedHorseNumbers: [],
          },
    ),
  setSelectedBetType: (betType) =>
    set((state) =>
      state.selectedBetType === betType
        ? { selectedBetType: betType }
        : { selectedBetType: betType, selectedHorseNumbers: [] },
    ),
  setSelectedHorseNumbers: (horseNumbers) =>
    set((state) => {
      const maxCount = state.selectedBetType
        ? BET_TYPE_HORSE_COUNT[state.selectedBetType]
        : undefined;
      return {
        selectedHorseNumbers: dedupeHorseNumbers(horseNumbers, maxCount),
      };
    }),
  toggleHorseNumber: (horseNumber, maxCount) =>
    set((state) => {
      const exists = state.selectedHorseNumbers.includes(horseNumber);
      if (exists) {
        return {
          selectedHorseNumbers: state.selectedHorseNumbers.filter(
            (n) => n !== horseNumber,
          ),
        };
      }
      if (maxCount === 1) {
        return { selectedHorseNumbers: [horseNumber] };
      }
      if (state.selectedHorseNumbers.length >= maxCount) {
        return state;
      }
      return {
        selectedHorseNumbers: [...state.selectedHorseNumbers, horseNumber],
      };
    }),
  clearBetSelection: () =>
    set({
      selectedRaceId: null,
      selectedBetType: null,
      selectedHorseNumbers: [],
    }),
}));
