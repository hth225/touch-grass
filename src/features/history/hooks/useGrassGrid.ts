import { useMemo } from "react";
import {
  subYears,
  eachDayOfInterval,
  getDay,
  differenceInCalendarWeeks,
} from "date-fns";
import { toDateKey } from "@shared/utils/date";
import { useWorkoutStore } from "@features/workout/stores/useWorkoutStore";

export interface GrassCell {
  dateKey: string;
  count: number;
  weekIndex: number;
  dayOfWeek: number;
}

export function useGrassGrid() {
  const logs = useWorkoutStore((s) => s.logs);

  return useMemo(() => {
    const today = new Date();
    const rangeStart = subYears(today, 1);
    const days = eachDayOfInterval({ start: rangeStart, end: today });

    const grid: GrassCell[] = days.map((day) => {
      const dateKey = toDateKey(day);
      const dayOfWeek = getDay(day); // 0 = Sunday
      const weekIndex = differenceInCalendarWeeks(day, rangeStart, {
        weekStartsOn: 0,
      });
      return {
        dateKey,
        count: logs[dateKey] ?? 0,
        weekIndex,
        dayOfWeek,
      };
    });

    const totalWeeks =
      grid.length > 0 ? grid[grid.length - 1].weekIndex + 1 : 0;
    const totalWorkouts = grid.reduce((sum, cell) => sum + cell.count, 0);
    const totalDaysWorkedOut = grid.filter((cell) => cell.count > 0).length;

    const startYear = rangeStart.getFullYear();
    const endYear = today.getFullYear();

    return {
      grid,
      totalWeeks,
      totalWorkouts,
      totalDaysWorkedOut,
      startYear,
      endYear,
      rangeStart,
    };
  }, [logs]);
}
