/**
 * Tab Bar Icon Component
 * Animated icon for tab navigation
 */

import React from 'react';
import {View, StyleSheet} from 'react-native';
import Animated, {useAnimatedStyle, withSpring, withTiming} from 'react-native-reanimated';
import {Canvas, Path, Skia} from '@shopify/react-native-skia';

interface TabBarIconProps {
  name: string;
  size?: number;
  color: string;
  focused: boolean;
}

export const TabBarIcon: React.FC<TabBarIconProps> = ({
  name,
  size = 24,
  color,
  focused,
}) => {
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          scale: withSpring(focused ? 1.1 : 1, {
            damping: 15,
            stiffness: 150,
          }),
        },
        {
          translateY: withTiming(focused ? -2 : 0, {
            duration: 200,
          }),
        },
      ],
      opacity: withTiming(focused ? 1 : 0.6, {
        duration: 200,
      }),
    };
  });

  // Simple icon paths (simplified versions)
  const getIconPath = (iconName: string) => {
    const path = Skia.Path.Make();

    switch (iconName) {
      case 'folder-open':
        path.moveTo(4, 6);
        path.lineTo(20, 6);
        path.lineTo(20, 20);
        path.lineTo(4, 20);
        path.close();
        break;
      case 'document-text':
        path.moveTo(8, 4);
        path.lineTo(16, 4);
        path.lineTo(16, 20);
        path.lineTo(8, 20);
        path.close();
        break;
      case 'clipboard':
        path.moveTo(6, 4);
        path.lineTo(18, 4);
        path.lineTo(18, 20);
        path.lineTo(6, 20);
        path.close();
        break;
      case 'settings':
        path.addCircle(12, 12, 4);
        break;
      default:
        path.addCircle(12, 12, 6);
    }

    return path;
  };

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <Canvas style={{width: size, height: size}}>
        <Path path={getIconPath(name)} color={color} style="stroke" strokeWidth={2} />
      </Canvas>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
