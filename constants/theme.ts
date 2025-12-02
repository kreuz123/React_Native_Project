/**
 * Lush Re-treat Brand Colors and Theme
 * Based on collaborative brainstorming with studio owner
 */

import { Platform } from 'react-native';

// Brand Colors
export const BrandColors = {
  pink: '#efb2d0',      // Representing warmth and care
  cream: '#FFF8E7',     // Suggesting relaxation and serenity
  green: '#34a853',     // Vibrant, forest-like tone for natural services
  darkGreen: '#2d8e47', // Darker shade for active states
  white: '#FFFFFF',
  lightGray: '#F5F5F5',
  mediumGray: '#999',
  darkGray: '#666',
  textDark: '#333',
};

const tintColorLight = BrandColors.green;
const tintColorDark = BrandColors.pink;

export const Colors = {
  light: {
    text: BrandColors.textDark,
    background: BrandColors.cream,
    tint: tintColorLight,
    icon: BrandColors.green,
    tabIconDefault: BrandColors.mediumGray,
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: BrandColors.cream,
    background: '#151718',
    tint: tintColorDark,
    icon: BrandColors.pink,
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
