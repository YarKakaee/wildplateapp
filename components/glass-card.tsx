import { BorderRadius, Shadows } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { BlurView } from 'expo-blur';
import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';

interface GlassCardProps {
	children: React.ReactNode;
	style?: ViewStyle;
	intensity?: number;
}

export function GlassCard({ children, style, intensity = 20 }: GlassCardProps) {
	const colorScheme = useColorScheme();
	const isDark = colorScheme === 'dark';

	return (
		<View style={[styles.container, Shadows.medium, style]}>
			<BlurView
				intensity={intensity}
				tint={isDark ? 'dark' : 'light'}
				style={[
					styles.blur,
					{
						backgroundColor: isDark
							? 'rgba(28, 28, 30, 0.7)'
							: 'rgba(255, 255, 255, 0.7)',
					},
				]}
			>
				{children}
			</BlurView>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		borderRadius: BorderRadius.lg,
		overflow: 'hidden',
	},
	blur: {
		borderWidth: 1,
		borderColor: 'rgba(255, 255, 255, 0.18)',
	},
});

