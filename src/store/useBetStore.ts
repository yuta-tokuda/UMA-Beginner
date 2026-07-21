import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { dedupeHorseNumbers } from '@/lib/betSelection';
import {
  DEFAULT_BET_AMOUNT,
  INITIAL_VIRTUAL_BALANCE,
  evaluateBet,
} from '@/lib/betResult';
import {
  BET_TYPE_HORSE_COUNT,
  type BetResult,
  type BetType,
  type PurchaseHistory,
  type Race,
} from '@/types';

interface BetStoreState {
  selectedRaceId: string | null;
  selectedBetType: BetType | null;
  selectedHorseNumbers: number[];
  betAmount: number;
  virtualBalance: number;
  result: BetResult | null;
  history: PurchaseHistory[];
  setSelectedRaceId: (raceId: string) => void;
  setSelectedBetType: (betType: BetType) => void;
  setSelectedHorseNumbers: (horseNumbers: number[]) => void;
  toggleHorseNumber: (horseNumber: number, maxCount: number) => void;
  placeBet: (race: Race) => { ok: true } | { ok: false; reason: 'insufficient' | 'invalid' };
  clearResult: () => void;
  clearBetSelection: () => void;
  resetSession: () => void;
}

export const useBetStore = create<BetStoreState>()(
  persist(
    (set, get) => ({
      selectedRaceId: null,
      selectedBetType: null,
      selectedHorseNumbers: [],
      betAmount: DEFAULT_BET_AMOUNT,
      virtualBalance: INITIAL_VIRTUAL_BALANCE,
      result: null,
      history: [],
      setSelectedRaceId: (raceId) =>
        set((state) =>
          state.selectedRaceId === raceId
            ? { selectedRaceId: raceId, result: null }
            : {
                selectedRaceId: raceId,
                selectedBetType: null,
                selectedHorseNumbers: [],
                result: null,
              },
        ),
      setSelectedBetType: (betType) =>
        set((state) =>
          state.selectedBetType === betType
            ? { selectedBetType: betType, result: null }
            : {
                selectedBetType: betType,
                selectedHorseNumbers: [],
                result: null,
              },
        ),
      setSelectedHorseNumbers: (horseNumbers) =>
        set((state) => {
          const maxCount = state.selectedBetType
            ? BET_TYPE_HORSE_COUNT[state.selectedBetType]
            : undefined;
          return {
            selectedHorseNumbers: dedupeHorseNumbers(horseNumbers, maxCount),
            result: null,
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
              result: null,
            };
          }
          if (maxCount === 1) {
            return { selectedHorseNumbers: [horseNumber], result: null };
          }
          if (state.selectedHorseNumbers.length >= maxCount) {
            return state;
          }
          return {
            selectedHorseNumbers: [...state.selectedHorseNumbers, horseNumber],
            result: null,
          };
        }),
      placeBet: (race) => {
        const state = get();
        const betType = state.selectedBetType;
        if (
          !betType ||
          state.selectedRaceId !== race.id ||
          state.selectedHorseNumbers.length !== BET_TYPE_HORSE_COUNT[betType]
        ) {
          return { ok: false, reason: 'invalid' };
        }
        if (state.virtualBalance < state.betAmount) {
          return { ok: false, reason: 'insufficient' };
        }

        const evaluation = evaluateBet({
          race,
          betType,
          selectedHorseNumbers: state.selectedHorseNumbers,
        });
        const entry: PurchaseHistory = {
          id: `${race.id}-${Date.now()}`,
          raceId: race.id,
          raceName: race.name,
          ticket: {
            betType,
            selectedHorseNumbers: [...state.selectedHorseNumbers],
            amount: state.betAmount,
          },
          result: evaluation,
          timestamp: Date.now(),
        };

        set({
          virtualBalance: state.virtualBalance - state.betAmount + evaluation.payout,
          result: evaluation,
          history: [entry, ...state.history],
        });
        return { ok: true };
      },
      clearResult: () => set({ result: null }),
      clearBetSelection: () =>
        set({
          selectedRaceId: null,
          selectedBetType: null,
          selectedHorseNumbers: [],
          result: null,
        }),
      resetSession: () =>
        set({
          selectedRaceId: null,
          selectedBetType: null,
          selectedHorseNumbers: [],
          betAmount: DEFAULT_BET_AMOUNT,
          virtualBalance: INITIAL_VIRTUAL_BALANCE,
          result: null,
          history: [],
        }),
    }),
    {
      name: 'uma-beginner-bet',
      partialize: (state) => ({
        virtualBalance: state.virtualBalance,
        history: state.history,
      }),
    },
  ),
);
