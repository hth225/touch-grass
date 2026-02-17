import { useMemo } from "react";
import {
  startOfYear,
  startOfMonth,
  differenceInCalendarWeeks,
  format,
} from "date-fns";

interface MonthLabel {
  label: string;
  weekIndex: number;
}

export function useMonthLabels(year: number): MonthLabel[] {
  return useMemo(() => {
    const yearStart = startOfYear(new Date(year, 0, 1));
    const labels: MonthLabel[] = [];

    for (let month = 0; month < 12; month++) {
      const monthStart = startOfMonth(new Date(year, month, 1));
      const weekIndex = differenceInCalendarWeeks(monthStart, yearStart, {
        weekStartsOn: 0,
      });
      labels.push({
        label: format(monthStart, "MMM"),
        weekIndex,
      });
    }

    return labels;
  }, [year]);
}
