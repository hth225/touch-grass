import { useMemo } from "react";
import {
  startOfYear,
  endOfYear,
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

export function useGrassGrid(year?: number) {
  const logs = useWorkoutStore((s) => s.logs);
  const targetYear = year ?? new Date().getFullYear();

  return useMemo(() => {
    const yearStart = startOfYear(new Date(targetYear, 0, 1));
    const yearEnd = endOfYear(yearStart);
    const days = eachDayOfInterval({ start: yearStart, end: yearEnd });

    const grid: GrassCell[] = days.map((day) => {
      const dateKey = toDateKey(day);
      const dayOfWeek = getDay(day); // 0 = Sunday
      const weekIndex = differenceInCalendarWeeks(day, yearStart, {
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

    return { grid, totalWeeks, totalWorkouts, totalDaysWorkedOut, targetYear };
  }, [logs, targetYear]);
}
