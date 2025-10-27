import { BorderRadius, Shadows, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface ScanButtonProps {
	onPress: () => void;
}

export function ScanButton({ onPress }: ScanButtonProps) {
	const colorScheme = useColorScheme();
	const isDark = colorScheme === 'dark';

	return (
		<TouchableOpacity
			style={[
				styles.container,
				{
					backgroundColor: isDark ? '#1C1C1E' : '#FFFFFF',
					borderColor: isDark ? '#2C2C2E' : '#E5E5EA',
				},
			]}
			onPress={onPress}
			activeOpacity={0.7}
		>
			<View style={styles.iconWrapper}>
				<Ionicons
					name="camera"
					size={24}
					color={isDark ? '#FFFFFF' : '#000000'}
				/>
			</View>
			<Text
				style={[
					styles.title,
					{ color: isDark ? '#FFFFFF' : '#000000' },
				]}
			>
				Scan Food
			</Text>
			<Text
				style={[
					styles.subtitle,
					{ color: isDark ? '#8E8E93' : '#8E8E93' },
				]}
			>
				Tap to scan barcode or food
			</Text>
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	container: {
		marginHorizontal: Spacing.lg,
		marginVertical: Spacing.lg,
		borderRadius: BorderRadius.md,
		borderWidth: 1,
		padding: Spacing.xl,
		flexDirection: 'row',
		alignItems: 'center',
		...Shadows.small,
	},
	iconWrapper: {
		width: 40,
		height: 40,
		borderRadius: 20,
		backgroundColor: '#F2F2F7',
		alignItems: 'center',
		justifyContent: 'center',
		marginRight: Spacing.md,
	},
	title: {
		...Typography.title3,
		flex: 1,
	},
	subtitle: {
		...Typography.footnote,
		marginTop: 2,
	},
});
