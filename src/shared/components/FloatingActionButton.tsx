import React, { useRef, useCallback } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { appColors } from "@shared/theme";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const SIZE = 120;
const STROKE_WIDTH = 4;
const RADIUS = (SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const HOLD_DURATION = 1500;

interface FloatingActionButtonProps {
  todayCount: number;
  onComplete: () => void;
  bottomInset: number;
}

export function FloatingActionButton({
  todayCount,
  onComplete,
  bottomInset,
}: FloatingActionButtonProps) {
  const progress = useRef(new Animated.Value(0)).current;
  const animationRef = useRef<Animated.CompositeAnimation | null>(null);

  const strokeDashoffset = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [CIRCUMFERENCE, 0],
  });

  const handlePressIn = useCallback(() => {
    animationRef.current?.stop();
    animationRef.current = null;
    progress.setValue(0);
    const anim = Animated.timing(progress, {
      toValue: 1,
      duration: HOLD_DURATION,
      useNativeDriver: false,
    });
    animationRef.current = anim;
    anim.start(({ finished }) => {
      if (finished) {
        onComplete();
        const resetAnim = Animated.timing(progress, {
          toValue: 0,
          duration: 150,
          useNativeDriver: false,
        });
        animationRef.current = resetAnim;
        resetAnim.start(() => {
          animationRef.current = null;
        });
      }
    });
  }, [onComplete, progress]);

  const handlePressOut = useCallback(() => {
    animationRef.current?.stop();
    animationRef.current = null;
    const resetAnim = Animated.timing(progress, {
      toValue: 0,
      duration: 150,
      useNativeDriver: false,
    });
    animationRef.current = resetAnim;
    resetAnim.start(() => {
      animationRef.current = null;
    });
  }, [progress]);

  return (
    <View style={[styles.wrapper, { bottom: 48 + bottomInset }]}>
      <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut}>
        <View style={styles.button}>
          <Svg
            width={SIZE}
            height={SIZE}
            style={styles.ring}
          >
            <AnimatedCircle
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={RADIUS}
              stroke={appColors.white}
              strokeWidth={STROKE_WIDTH}
              fill="none"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              rotation={-90}
              origin={`${SIZE / 2}, ${SIZE / 2}`}
            />
          </Svg>
          <View style={styles.content}>
            <Text style={styles.count}>{todayCount}</Text>
            <Text style={styles.label}>hold</Text>
          </View>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    alignSelf: "center",
  },
  button: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    backgroundColor: appColors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  ring: {
    position: "absolute",
  },
  content: {
    alignItems: "center",
  },
  count: {
    fontSize: 32,
    fontWeight: "700",
    color: appColors.white,
  },
  label: {
    fontSize: 12,
    color: appColors.white,
    opacity: 0.8,
    marginTop: -2,
  },
});
