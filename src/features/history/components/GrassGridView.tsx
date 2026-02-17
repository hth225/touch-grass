import React, { useRef } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import type { ScrollView as ScrollViewType } from "react-native";
import { GrassSquare } from "@shared/components/GrassSquare";
import {
  appColors,
  grassColors,
  squareSize,
  squareGap,
  spacing,
  typography,
} from "@shared/theme";
import type { GrassCell } from "../hooks/useGrassGrid";

interface MonthLabel {
  label: string;
  weekIndex: number;
}

interface GrassGridViewProps {
  grid: GrassCell[];
  totalWeeks: number;
  totalWorkouts: number;
  totalDaysWorkedOut: number;
  startYear: number;
  endYear: number;
  monthLabels: MonthLabel[];
}

export function GrassGridView({
  grid,
  totalWeeks,
  totalWorkouts,
  totalDaysWorkedOut,
  startYear,
  endYear,
  monthLabels,
}: GrassGridViewProps) {
  const columns: (GrassCell | null)[][] = [];
  for (let w = 0; w < totalWeeks; w++) {
    columns.push(Array(7).fill(null));
  }
  for (const cell of grid) {
    columns[cell.weekIndex][cell.dayOfWeek] = cell;
  }

  const scrollRef = useRef<ScrollViewType>(null);
  const columnWidth = squareSize + squareGap;

  return (
    <View style={styles.container}>
      <Text style={styles.year}>
        {startYear === endYear ? `${startYear}` : `${startYear}~${endYear}`}
      </Text>

      <Text style={styles.summary}>
        {totalWorkouts} {totalWorkouts === 1 ? "workout" : "workouts"} across{" "}
        {totalDaysWorkedOut} {totalDaysWorkedOut === 1 ? "day" : "days"}
      </Text>

      <View style={styles.gridContainer}>
        {/* Month labels */}
        <ScrollView
          ref={scrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          onContentSizeChange={() => {
            scrollRef.current?.scrollToEnd({ animated: false });
          }}
        >
          <View>
            <View style={styles.monthRow}>
              {monthLabels.map((m) => (
                <Text
                  key={m.label}
                  style={[
                    styles.monthLabel,
                    { left: m.weekIndex * columnWidth },
                  ]}
                >
                  {m.label}
                </Text>
              ))}
            </View>

            {/* Grid */}
            <View style={styles.gridRow}>
              {columns.map((week, wi) => (
                <View key={wi} style={styles.column}>
                  {week.map((cell, di) => (
                    <View key={di} style={styles.cellWrapper}>
                      {cell ? (
                        <GrassSquare count={cell.count} />
                      ) : (
                        <View style={styles.emptyCell} />
                      )}
                    </View>
                  ))}
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </View>

      {/* Legend */}
      <View style={styles.legend}>
        <Text style={styles.legendText}>Less</Text>
        {[
          grassColors.empty,
          grassColors.level1,
          grassColors.level2,
          grassColors.level3,
          grassColors.level4,
        ].map((color) => (
          <View key={color} style={[styles.legendSquare, { backgroundColor: color }]} />
        ))}
        <Text style={styles.legendText}>More</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: appColors.background,
    padding: spacing.md,
  },
  year: {
    fontSize: typography.title,
    fontWeight: "700",
    color: appColors.text,
    marginBottom: spacing.xs,
  },
  summary: {
    fontSize: typography.body,
    color: appColors.textSecondary,
    marginBottom: spacing.lg,
  },
  gridContainer: {
    backgroundColor: appColors.surface,
    borderRadius: 8,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: appColors.border,
  },
  scrollContent: {
    paddingRight: spacing.sm,
  },
  monthRow: {
    height: 20,
    position: "relative",
    marginBottom: spacing.xs,
  },
  monthLabel: {
    position: "absolute",
    fontSize: typography.caption,
    color: appColors.textSecondary,
  },
  gridRow: {
    flexDirection: "row",
  },
  column: {
    marginRight: squareGap,
  },
  cellWrapper: {
    marginBottom: squareGap,
  },
  emptyCell: {
    width: squareSize,
    height: squareSize,
  },
  legend: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    marginTop: spacing.md,
    gap: 3,
  },
  legendSquare: {
    width: squareSize,
    height: squareSize,
    borderRadius: 2,
  },
  legendText: {
    fontSize: typography.caption,
    color: appColors.textSecondary,
    marginHorizontal: spacing.xs,
  },
});
