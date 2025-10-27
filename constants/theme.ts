/**
 * Wild Plate - Design System
 * Minimal, clean iOS aesthetic inspired by Cal.AI
 */

import { Platform } from 'react-native';

// Brand Colors - Minimal palette
export const BrandColors = {
	// Primary - Subtle, not overwhelming
	primary: '#000000',
	accent: '#007AFF',

	// Neutrals - Clean grays
	backgroundLight: '#FFFFFF',
	backgroundGray: '#F5F5F7',
	cardLight: '#FFFFFF',
	textPrimary: '#000000',
	textSecondary: '#8E8E93',
	textTertiary: '#C7C7CC',

	// Dark Mode
	backgroundDark: '#000000',
	cardDark: '#1C1C1E',
	textPrimaryDark: '#FFFFFF',
	textSecondaryDark: '#8E8E93',

	// Minimal accent colors for scores (very subtle)
	scoreGood: '#34C759',
	scoreMedium: '#FF9500',
	scoreLow: '#FF3B30',
};

export const Colors = {
	light: {
		text: BrandColors.textPrimary,
		textSecondary: BrandColors.textSecondary,
		background: BrandColors.backgroundLight,
		card: BrandColors.cardLight,
		tint: BrandColors.primary,
		icon: BrandColors.textSecondary,
		tabIconDefault: BrandColors.textSecondary,
		tabIconSelected: BrandColors.primary,
	},
	dark: {
		text: BrandColors.textPrimaryDark,
		textSecondary: BrandColors.textSecondaryDark,
		background: BrandColors.backgroundDark,
		card: BrandColors.cardDark,
		tint: BrandColors.accent,
		icon: BrandColors.textSecondaryDark,
		tabIconDefault: BrandColors.textSecondaryDark,
		tabIconSelected: BrandColors.accent,
	},
};

export const Spacing = {
	xs: 4,
	sm: 8,
	md: 12,
	lg: 16,
	xl: 20,
	'2xl': 24,
	'3xl': 32,
	'4xl': 40,
	'5xl': 48,
};

export const BorderRadius = {
	xs: 8,
	sm: 12,
	md: 16,
	lg: 20,
	full: 9999,
};

export const Typography = {
	// Display
	largeTitle: {
		fontSize: 34,
		fontWeight: '700',
		lineHeight: 41,
	},
	// Titles
	title1: {
		fontSize: 28,
		fontWeight: '700',
		lineHeight: 34,
	},
	title2: {
		fontSize: 22,
		fontWeight: '600',
		lineHeight: 28,
	},
	title3: {
		fontSize: 20,
		fontWeight: '600',
		lineHeight: 25,
	},
	// Body
	body: {
		fontSize: 17,
		fontWeight: '400',
		lineHeight: 22,
	},
	bodyMedium: {
		fontSize: 17,
		fontWeight: '500',
		lineHeight: 22,
	},
	// Labels
	callout: {
		fontSize: 16,
		fontWeight: '400',
		lineHeight: 21,
	},
	subheadline: {
		fontSize: 15,
		fontWeight: '400',
		lineHeight: 20,
	},
	footnote: {
		fontSize: 13,
		fontWeight: '400',
		lineHeight: 18,
	},
	caption: {
		fontSize: 12,
		fontWeight: '400',
		lineHeight: 16,
	},
};

export const Shadows = {
	none: {
		shadowColor: 'transparent',
		shadowOffset: { width: 0, height: 0 },
		shadowOpacity: 0,
		shadowRadius: 0,
		elevation: 0,
	},
	small: {
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.05,
		shadowRadius: 3,
		elevation: 1,
	},
	medium: {
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.08,
		shadowRadius: 6,
		elevation: 2,
	},
};

export const Fonts = Platform.select({
	ios: {
		sans: 'system-ui',
		serif: 'ui-serif',
		rounded: 'ui-rounded',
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
		rounded:
			"'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
		mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
	},
});
