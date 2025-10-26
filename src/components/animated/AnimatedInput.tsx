/**
 * Component 1.3 - Animated Text Input
 * Floating label input with animations
 */

import React, {useState} from 'react';
import {TextInput, StyleSheet, View, Text} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import {useTheme} from '@theme';

interface AnimatedInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  error?: string;
}

export const AnimatedInput: React.FC<AnimatedInputProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  error,
}) => {
  const {colors, typography} = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const focusAnimation = useSharedValue(0);

  const handleFocus = () => {
    setIsFocused(true);
    focusAnimation.value = withTiming(1, {duration: 200});
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (!value) {
      focusAnimation.value = withTiming(0, {duration: 200});
    }
  };

  const labelStyle = useAnimatedStyle(() => {
    const translateY = interpolate(focusAnimation.value, [0, 1], [0, -24]);
    const scale = interpolate(focusAnimation.value, [0, 1], [1, 0.85]);

    return {
      transform: [{translateY}, {scale}],
    };
  });

  const containerStyle = useAnimatedStyle(() => {
    const borderColor = interpolate(
      focusAnimation.value,
      [0, 1],
      [colors.border, colors.primary],
    );

    return {
      borderColor,
    };
  });

  return (
    <View style={styles.wrapper}>
      <Animated.View
        style={[
          styles.container,
          {backgroundColor: colors.surface},
          containerStyle,
        ]}>
        <Animated.Text
          style={[
            styles.label,
            {color: isFocused ? colors.primary : colors.textSecondary},
            labelStyle,
          ]}>
          {label}
        </Animated.Text>
        <TextInput
          style={[styles.input, {color: colors.text}]}
          value={value}
          onChangeText={onChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          placeholderTextColor={colors.textTertiary}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          accessible
          accessibilityLabel={label}
        />
      </Animated.View>
      {error && <Text style={[styles.error, {color: colors.error}]}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  container: {
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 12,
  },
  label: {
    position: 'absolute',
    top: 18,
    left: 16,
    fontSize: 16,
    fontWeight: '500',
  },
  input: {
    fontSize: 16,
    paddingVertical: 4,
  },
  error: {
    fontSize: 13,
    marginTop: 4,
    marginLeft: 16,
  },
});
