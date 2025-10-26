/**
 * Component 1.1 - Animated Card
 * Reusable card with gestures and animations
 */

import React from 'react';
import {StyleSheet, Pressable} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  useAnimatedGestureHandler,
} from 'react-native-reanimated';
import {PanGestureHandler, TapGestureHandler} from 'react-native-gesture-handler';
import {Canvas, RoundedRect, LinearGradient, vec, Shadow} from '@shopify/react-native-skia';
import {useTheme} from '@theme';

interface AnimatedCardProps {
  width?: number;
  height?: number;
  backgroundColor?: string;
  elevation?: number;
  onPress?: () => void;
  children?: React.ReactNode;
}

export const AnimatedCard: React.FC<AnimatedCardProps> = ({
  width = 300,
  height = 150,
  backgroundColor,
  elevation = 4,
  onPress,
  children,
}) => {
  const {colors} = useTheme();
  const scale = useSharedValue(1);
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(1);

  const pressHandler = useAnimatedGestureHandler({
    onStart: () => {
      scale.value = withSpring(0.96, {stiffness: 240, damping: 18});
      translateY.value = withSpring(-8, {stiffness: 240, damping: 18});
      opacity.value = withTiming(0.85, {duration: 150});
    },
    onEnd: () => {
      scale.value = withTiming(1, {duration: 260});
      translateY.value = withTiming(0, {duration: 260});
      opacity.value = withTiming(1, {duration: 260});
    },
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}, {translateY: translateY.value}],
    opacity: opacity.value,
  }));

  const bgColor = backgroundColor || colors.surface;

  return (
    <TapGestureHandler onGestureEvent={pressHandler}>
      <Animated.View
        style={[
          styles.container,
          {width, height},
          animatedStyle,
        ]}
        accessible
        accessibilityRole="button"
        accessibilityLabel="Animated card">
        <Canvas style={{width, height}}>
          <RoundedRect x={0} y={0} width={width} height={height} r={12}>
            <LinearGradient
              start={vec(0, 0)}
              end={vec(width, height)}
              colors={[bgColor, bgColor]}
            />
            <Shadow dx={0} dy={elevation} blur={elevation * 2} color="rgba(0,0,0,0.15)" />
          </RoundedRect>
        </Canvas>
        {children && <Animated.View style={styles.content}>{children}</Animated.View>}
      </Animated.View>
    </TapGestureHandler>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  content: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    padding: 16,
  },
});
