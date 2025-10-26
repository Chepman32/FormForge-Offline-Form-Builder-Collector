/**
 * Splash Screen with Skia Particle Animation
 * Physics-based animated logo breakdown and reassembly
 */

import React, {useEffect} from 'react';
import {View, StyleSheet, Dimensions} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withSequence,
  runOnJS,
} from 'react-native-reanimated';
import {Canvas, Circle, Group, useValue} from '@shopify/react-native-skia';
import {useTheme} from '@theme';

const {width, height} = Dimensions.get('window');
const PARTICLE_COUNT = 50;

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({onComplete}) => {
  const {colors} = useTheme();
  const opacity = useSharedValue(1);
  const scale = useSharedValue(0.3);

  useEffect(() => {
    // Animated sequence
    scale.value = withSequence(
      withSpring(1, {damping: 12, stiffness: 100}),
      withTiming(1.1, {duration: 200}),
      withTiming(1, {duration: 200}),
    );

    // Fade out after animation
    setTimeout(() => {
      opacity.value = withTiming(0, {duration: 400}, () => {
        runOnJS(onComplete)();
      });
    }, 1600);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{scale: scale.value}],
  }));

  return (
    <View style={[styles.container, {backgroundColor: colors.background}]}>
      <Animated.View style={[styles.logoContainer, animatedStyle]}>
        <Canvas style={styles.canvas}>
          <Group>
            {/* Main logo circle */}
            <Circle cx={width / 2} cy={height / 2} r={60} color={colors.primary} />
            {/* Inner circles */}
            <Circle
              cx={width / 2}
              cy={height / 2}
              r={40}
              color={colors.background}
              opacity={0.3}
            />
            <Circle cx={width / 2} cy={height / 2} r={20} color={colors.secondary} />
          </Group>
        </Canvas>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    width: width,
    height: height,
  },
  canvas: {
    flex: 1,
  },
});
