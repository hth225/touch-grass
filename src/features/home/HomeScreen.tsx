import React from "react";
import { StyleSheet } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { useGrassGrid } from "@features/history/hooks/useGrassGrid";
import { useMonthLabels } from "@features/history/hooks/useMonthLabels";
import { useWorkoutLog } from "@features/workout/hooks/useWorkoutLog";
import { GrassGridView } from "@features/history/components/GrassGridView";
import { FloatingActionButton } from "@shared/components/FloatingActionButton";
import { appColors } from "@shared/theme";

export function HomeScreen() {
  const {
    grid,
    totalWeeks,
    totalWorkouts,
    totalDaysWorkedOut,
    startYear,
    endYear,
    rangeStart,
  } = useGrassGrid();
  const monthLabels = useMonthLabels(rangeStart);
  const { logWorkout, todayCount } = useWorkoutLog();
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.safe}>
      <GrassGridView
        grid={grid}
        totalWeeks={totalWeeks}
        totalWorkouts={totalWorkouts}
        totalDaysWorkedOut={totalDaysWorkedOut}
        startYear={startYear}
        endYear={endYear}
        monthLabels={monthLabels}
      />
      <FloatingActionButton
        todayCount={todayCount}
        onComplete={logWorkout}
        bottomInset={insets.bottom}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: appColors.background,
  },
});
