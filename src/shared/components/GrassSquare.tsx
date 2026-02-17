import React from "react";
import { View } from "react-native";
import { squareSize, squareBorderRadius, grassColors } from "@shared/theme";

interface GrassSquareProps {
  count: number;
}

function getGrassColor(count: number): string {
  if (count === 0) return grassColors.empty;
  if (count === 1) return grassColors.level1;
  if (count === 2) return grassColors.level2;
  if (count === 3) return grassColors.level3;
  return grassColors.level4;
}

export const GrassSquare = React.memo(function GrassSquare({
  count,
}: GrassSquareProps) {
  return (
    <View
      style={{
        width: squareSize,
        height: squareSize,
        borderRadius: squareBorderRadius,
        backgroundColor: getGrassColor(count),
      }}
    />
  );
});
