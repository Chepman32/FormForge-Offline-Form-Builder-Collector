/**
 * Component 1.4 - Animated Switch
 * Custom animated toggle switch
 */

import React from 'react';
import {StyleSheet} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolateColor,
} from 'react-native-reanimated';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import {useTheme} from '@theme';

interface AnimatedSwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
}

export const AnimatedSwitch: React.FC<AnimatedSwitchProps> = ({
  value,
  onValueChange,
  disabled = false,
}) => {
  const {colors} = useTheme();
  const switchAnimation = useSharedValue(value ? 1 : 0);

  React.useEffect(() => {
    switchAnimation.value = withSpring(value ? 1 : 0, {
      stiffness: 180,
      damping: 14,
    });
  }, [value]);

  const tap = Gesture.Tap()
    .enabled(!disabled)
    .onEnd(() => {
      onValueChange(!value);
    });

  const trackStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      switchAnimation.value,
      [0, 1],
      [colors.border, colors.primary],
    );

    return {
      backgroundColor,
    };
  });

  const thumbStyle = useAnimatedStyle(() => {
    const translateX = switchAnimation.value * 24;

    return {
      transform: [{translateX}],
    };
  });

  return (
    <GestureDetector gesture={tap}>
      <Animated.View
        style={[
          styles.track,
          trackStyle,
          disabled && {opacity: 0.5},
        ]}
        accessible
        accessibilityRole="switch"
        accessibilityState={{checked: value, disabled}}>
        <Animated.View style={[styles.thumb, thumbStyle]} />
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  track: {
    width: 52,
    height: 32,
    borderRadius: 16,
    padding: 4,
  },
  thumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
});
