import { useMemo } from "react";
import {
  startOfMonth,
  addMonths,
  differenceInCalendarWeeks,
  format,
  isBefore,
} from "date-fns";

interface MonthLabel {
  label: string;
  weekIndex: number;
}

export function useMonthLabels(rangeStart: Date): MonthLabel[] {
  return useMemo(() => {
    const today = new Date();
    const labels: MonthLabel[] = [];

    // Start from the first month boundary after rangeStart
    let cursor = startOfMonth(addMonths(rangeStart, 1));

    while (isBefore(cursor, today) || cursor.getTime() === today.getTime()) {
      const weekIndex = differenceInCalendarWeeks(cursor, rangeStart, {
        weekStartsOn: 0,
      });
      labels.push({
        label: format(cursor, "MMM"),
        weekIndex,
      });
      cursor = addMonths(cursor, 1);
    }

    return labels;
  }, [rangeStart]);
}
