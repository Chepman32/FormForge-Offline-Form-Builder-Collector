/**
 * Component 1.5 - Animated Progress Bar
 * Smooth progress indicator
 */

import React, {useEffect} from 'react';
import {View, StyleSheet, Text} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
} from 'react-native-reanimated';
import {Canvas, RoundedRect, LinearGradient, vec} from '@shopify/react-native-skia';
import {useTheme} from '@theme';

interface AnimatedProgressBarProps {
  progress: number; // 0 to 1
  height?: number;
  showLabel?: boolean;
  color?: string;
}

export const AnimatedProgressBar: React.FC<AnimatedProgressBarProps> = ({
  progress,
  height = 8,
  showLabel = false,
  color,
}) => {
  const {colors} = useTheme();
  const progressAnimation = useSharedValue(0);

  useEffect(() => {
    progressAnimation.value = withSpring(progress, {
      stiffness: 100,
      damping: 15,
    });
  }, [progress]);

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progressAnimation.value * 100}%`,
  }));

  const barColor = color || colors.primary;

  return (
    <View style={styles.container}>
      <View style={[styles.track, {height, backgroundColor: colors.surfaceVariant}]}>
        <Animated.View
          style={[
            styles.progress,
            {height, backgroundColor: barColor},
            progressStyle,
          ]}
        />
      </View>
      {showLabel && (
        <Text style={[styles.label, {color: colors.textSecondary}]}>
          {Math.round(progress * 100)}%
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  track: {
    borderRadius: 4,
    overflow: 'hidden',
  },
  progress: {
    borderRadius: 4,
  },
  label: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'right',
    fontWeight: '600',
  },
});
