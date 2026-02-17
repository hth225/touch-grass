import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { zustandMMKVStorage } from "@shared/utils/storage";
import { todayKey } from "@shared/utils/date";
import type { WorkoutState } from "../types";

export const useWorkoutStore = create<WorkoutState>()(
  persist(
    (set) => ({
      logs: {},
      logWorkout: () =>
        set((state) => {
          const key = todayKey();
          return {
            logs: {
              ...state.logs,
              [key]: (state.logs[key] ?? 0) + 1,
            },
          };
        }),
    }),
    {
      name: "workout-store",
      storage: createJSONStorage(() => zustandMMKVStorage),
    },
  ),
);
