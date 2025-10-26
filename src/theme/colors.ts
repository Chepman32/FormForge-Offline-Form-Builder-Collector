/**
 * Color Tokens - Accessible palette with light/dark variants
 * Following iOS design guidelines with semantic colors
 */

export const ColorTokens = {
  light: {
    // Primary brand colors
    primary: '#007AFF',
    primaryDark: '#0051D5',
    primaryLight: '#4DA2FF',

    // Secondary colors
    secondary: '#5856D6',
    secondaryDark: '#3634A3',
    secondaryLight: '#7D7AFF',

    // Semantic colors
    success: '#34C759',
    warning: '#FF9500',
    error: '#FF3B30',
    info: '#5AC8FA',

    // Neutral colors
    background: '#FFFFFF',
    surface: '#F2F2F7',
    surfaceVariant: '#E5E5EA',
    border: '#C6C6C8',
    divider: '#D1D1D6',

    // Text colors
    text: '#000000',
    textSecondary: '#3C3C43',
    textTertiary: '#8E8E93',
    textQuaternary: '#C7C7CC',
    textInverse: '#FFFFFF',

    // Overlay
    overlay: 'rgba(0, 0, 0, 0.4)',
    scrim: 'rgba(0, 0, 0, 0.32)',

    // Shadows
    shadow: 'rgba(0, 0, 0, 0.1)',
    shadowDark: 'rgba(0, 0, 0, 0.2)',
  },
  dark: {
    // Primary brand colors
    primary: '#0A84FF',
    primaryDark: '#0066CC',
    primaryLight: '#409CFF',

    // Secondary colors
    secondary: '#5E5CE6',
    secondaryDark: '#4846B3',
    secondaryLight: '#7D7AFF',

    // Semantic colors
    success: '#32D74B',
    warning: '#FF9F0A',
    error: '#FF453A',
    info: '#64D2FF',

    // Neutral colors
    background: '#000000',
    surface: '#1C1C1E',
    surfaceVariant: '#2C2C2E',
    border: '#38383A',
    divider: '#48484A',

    // Text colors
    text: '#FFFFFF',
    textSecondary: '#EBEBF5',
    textTertiary: '#EBEBF599',
    textQuaternary: '#EBEBF54D',
    textInverse: '#000000',

    // Overlay
    overlay: 'rgba(0, 0, 0, 0.5)',
    scrim: 'rgba(0, 0, 0, 0.5)',

    // Shadows
    shadow: 'rgba(0, 0, 0, 0.3)',
    shadowDark: 'rgba(0, 0, 0, 0.5)',
  },
};

export type ColorScheme = keyof typeof ColorTokens;
export type ColorKey = keyof typeof ColorTokens.light;
