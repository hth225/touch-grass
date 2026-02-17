import { useWorkoutStore } from "../stores/useWorkoutStore";
import { todayKey } from "@shared/utils/date";

export function useWorkoutLog() {
  const logWorkout = useWorkoutStore((s) => s.logWorkout);
  const todayCount = useWorkoutStore((s) => s.logs[todayKey()] ?? 0);

  return {
    logWorkout,
    todayCount,
    hasWorkedOutToday: todayCount > 0,
  };
}
