import {
	BorderRadius,
	BrandColors,
	Spacing,
	Typography,
} from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
	FlatList,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from 'react-native';

interface ScanItem {
	id: string;
	name: string;
	timeAgo: string;
	score: number;
}

const mockScans: ScanItem[] = [
	{ id: '1', name: 'Kerrygold Butter', timeAgo: '2h ago', score: 92 },
	{ id: '2', name: 'Doritos', timeAgo: 'Today', score: 18 },
	{ id: '3', name: 'Wild Salmon', timeAgo: 'Yesterday', score: 88 },
	{ id: '4', name: 'Oat Milk', timeAgo: 'Yesterday', score: 48 },
	{ id: '5', name: 'Sourdough Bread', timeAgo: '2d ago', score: 71 },
];

function getScoreColor(score: number): string {
	if (score >= 80) return BrandColors.scoreGood;
	if (score >= 60) return BrandColors.scoreMedium;
	return BrandColors.scoreLow;
}

interface ScanItemCardProps {
	item: ScanItem;
	onPress: () => void;
}

function ScanItemCard({ item, onPress }: ScanItemCardProps) {
	const colorScheme = useColorScheme();
	const isDark = colorScheme === 'dark';
	const scoreColor = getScoreColor(item.score);

	return (
		<TouchableOpacity
			style={[
				styles.itemCard,
				{
					backgroundColor: isDark ? '#1C1C1E' : '#FFFFFF',
					borderColor: isDark ? '#2C2C2E' : '#E5E5EA',
				},
			]}
			onPress={onPress}
			activeOpacity={0.7}
		>
			<View style={styles.leftContent}>
				<View
					style={[
						styles.iconWrapper,
						{ backgroundColor: scoreColor + '15' },
					]}
				>
					<Ionicons name="restaurant" size={20} color={scoreColor} />
				</View>
				<View style={styles.textContent}>
					<Text
						style={[
							styles.foodName,
							{ color: isDark ? '#FFFFFF' : '#000000' },
						]}
					>
						{item.name}
					</Text>
					<Text
						style={[
							styles.timeStamp,
							{ color: isDark ? '#8E8E93' : '#8E8E93' },
						]}
					>
						{item.timeAgo}
					</Text>
				</View>
			</View>
			<View
				style={[
					styles.scoreBadge,
					{ backgroundColor: scoreColor + '15' },
				]}
			>
				<Text style={[styles.scoreText, { color: scoreColor }]}>
					{item.score}
				</Text>
			</View>
		</TouchableOpacity>
	);
}

export function RecentScans() {
	const colorScheme = useColorScheme();
	const isDark = colorScheme === 'dark';

	const renderItem = ({ item }: { item: ScanItem }) => (
		<ScanItemCard
			item={item}
			onPress={() => console.log('Open details for:', item.name)}
		/>
	);

	return (
		<View style={styles.container}>
			<View style={styles.header}>
				<Text
					style={[
						styles.sectionTitle,
						{ color: isDark ? '#FFFFFF' : '#000000' },
					]}
				>
					Recent Scans
				</Text>
				<TouchableOpacity>
					<Text style={styles.seeAll}>See All</Text>
				</TouchableOpacity>
			</View>

			<FlatList
				data={mockScans}
				renderItem={renderItem}
				keyExtractor={(item) => item.id}
				scrollEnabled={false}
				contentContainerStyle={styles.list}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		paddingHorizontal: Spacing.lg,
		paddingVertical: Spacing.md,
	},
	header: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: Spacing.md,
	},
	sectionTitle: {
		...Typography.title3,
		fontWeight: '600',
	},
	seeAll: {
		...Typography.subheadline,
		color: BrandColors.accent,
	},
	list: {
		gap: Spacing.xs,
	},
	itemCard: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		padding: Spacing.md,
		borderRadius: BorderRadius.sm,
		borderWidth: 1,
		marginBottom: Spacing.xs,
	},
	leftContent: {
		flexDirection: 'row',
		alignItems: 'center',
		flex: 1,
	},
	iconWrapper: {
		width: 36,
		height: 36,
		borderRadius: 18,
		alignItems: 'center',
		justifyContent: 'center',
		marginRight: Spacing.md,
	},
	textContent: {
		flex: 1,
	},
	foodName: {
		...Typography.body,
		fontWeight: '500',
		marginBottom: 2,
	},
	timeStamp: {
		...Typography.footnote,
	},
	scoreBadge: {
		paddingHorizontal: Spacing.md,
		paddingVertical: Spacing.xs,
		borderRadius: BorderRadius.xs,
	},
	scoreText: {
		...Typography.bodyMedium,
		fontWeight: '600',
	},
});
