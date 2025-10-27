import { BorderRadius, Shadows, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface StatItemProps {
	value: string;
	label: string;
	emoji?: string;
}

function StatItem({ value, label, emoji }: StatItemProps) {
	const colorScheme = useColorScheme();
	const isDark = colorScheme === 'dark';

	return (
		<View style={styles.statItem}>
			<Text
				style={[
					styles.statValue,
					{ color: isDark ? '#FFFFFF' : '#000000' },
				]}
			>
				{emoji && <Text>{emoji} </Text>}
				{value}
			</Text>
			<Text
				style={[
					styles.statLabel,
					{ color: isDark ? '#8E8E93' : '#8E8E93' },
				]}
			>
				{label}
			</Text>
		</View>
	);
}

export function TodayStats() {
	const colorScheme = useColorScheme();
	const isDark = colorScheme === 'dark';

	return (
		<View style={styles.container}>
			<View
				style={[
					styles.card,
					{
						backgroundColor: isDark ? '#1C1C1E' : '#FFFFFF',
						borderColor: isDark ? '#2C2C2E' : '#E5E5EA',
					},
				]}
			>
				<StatItem value="78" label="Avg Score" />
				<View style={styles.divider} />
				<StatItem value="12" label="Scanned" />
				<View style={styles.divider} />
				<StatItem value="7" label="Day Streak" emoji="🔥" />
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		paddingHorizontal: Spacing.lg,
		paddingVertical: Spacing.md,
	},
	card: {
		borderRadius: BorderRadius.md,
		borderWidth: 1,
		paddingVertical: Spacing.xl,
		flexDirection: 'row',
		justifyContent: 'space-around',
		alignItems: 'center',
		...Shadows.small,
	},
	statItem: {
		alignItems: 'center',
		flex: 1,
	},
	statValue: {
		...Typography.title2,
		marginBottom: Spacing.xs,
	},
	statLabel: {
		...Typography.footnote,
	},
	divider: {
		width: 1,
		height: 32,
		backgroundColor: '#E5E5EA',
	},
});
