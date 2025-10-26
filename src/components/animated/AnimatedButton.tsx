/**
 * Component 1.2 - Animated Button
 * Interactive button with spring animations
 */

import React from 'react';
import {Text, StyleSheet} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import {useTheme} from '@theme';

interface AnimatedButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
}

export const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
}) => {
  const {colors, typography} = useTheme();
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const tap = Gesture.Tap()
    .onBegin(() => {
      scale.value = withSpring(0.96, {stiffness: 240, damping: 18});
      opacity.value = withTiming(0.85, {duration: 150});
    })
    .onFinalize(() => {
      scale.value = withTiming(1, {duration: 260});
      opacity.value = withTiming(1, {duration: 260});
    })
    .onEnd(() => {
      if (!disabled) onPress();
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
    opacity: disabled ? 0.5 : opacity.value,
  }));

  const getBackgroundColor = () => {
    switch (variant) {
      case 'primary':
        return colors.primary;
      case 'secondary':
        return colors.secondary;
      case 'outline':
        return 'transparent';
      default:
        return colors.primary;
    }
  };

  const getTextColor = () => {
    return variant === 'outline' ? colors.primary : colors.textInverse;
  };

  const getSize = () => {
    switch (size) {
      case 'small':
        return {paddingHorizontal: 16, paddingVertical: 8, fontSize: 14};
      case 'medium':
        return {paddingHorizontal: 24, paddingVertical: 12, fontSize: 16};
      case 'large':
        return {paddingHorizontal: 32, paddingVertical: 16, fontSize: 18};
    }
  };

  const sizeStyle = getSize();

  return (
    <GestureDetector gesture={tap}>
      <Animated.View
        style={[
          styles.button,
          {
            backgroundColor: getBackgroundColor(),
            paddingHorizontal: sizeStyle.paddingHorizontal,
            paddingVertical: sizeStyle.paddingVertical,
            borderWidth: variant === 'outline' ? 2 : 0,
            borderColor: variant === 'outline' ? colors.primary : 'transparent',
          },
          animatedStyle,
        ]}
        accessible
        accessibilityRole="button"
        accessibilityLabel={title}
        accessibilityState={{disabled}}>
        <Text
          style={[
            styles.text,
            {color: getTextColor(), fontSize: sizeStyle.fontSize},
          ]}>
          {title}
        </Text>
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontWeight: '600',
  },
});
