import { RecentScans } from '@/components/recent-scans';
import { ScanButton } from '@/components/scan-button';
import { TodayStats } from '@/components/today-stats';
import { Colors, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
	SafeAreaView,
	ScrollView,
	StatusBar,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from 'react-native';

export default function HomeScreen() {
	const colorScheme = useColorScheme();
	const isDark = colorScheme === 'dark';

	const backgroundColor = isDark
		? Colors.dark.background
		: Colors.light.background;
	const textColor = isDark ? Colors.dark.text : Colors.light.text;

	return (
		<SafeAreaView style={[styles.container, { backgroundColor }]}>
			<StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

			{/* Navigation Header */}
			<View style={[styles.header, { backgroundColor }]}>
				<TouchableOpacity style={styles.profileButton}>
					<View
						style={[
							styles.profileCircle,
							{ backgroundColor: '#000000' },
						]}
					>
						<Ionicons name="person" size={14} color="#FFFFFF" />
					</View>
				</TouchableOpacity>

				<Text style={[styles.appTitle, { color: textColor }]}>
					Wild Plate
				</Text>

				<TouchableOpacity style={styles.settingsButton}>
					<Ionicons
						name="settings-outline"
						size={22}
						color={isDark ? Colors.dark.icon : Colors.light.icon}
					/>
				</TouchableOpacity>
			</View>

			{/* Main Content */}
			<ScrollView
				style={styles.scrollView}
				contentContainerStyle={styles.scrollContent}
				showsVerticalScrollIndicator={false}
			>
				{/* Hero Scan Button */}
				<ScanButton onPress={() => console.log('Scan pressed')} />

				{/* Today's Stats */}
				<TodayStats />

				{/* Recent Scans */}
				<RecentScans />

				{/* Bottom padding for tab bar */}
				<View style={{ height: 80 }} />
			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
	header: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		paddingHorizontal: Spacing.lg,
		paddingVertical: Spacing.md,
	},
	profileButton: {
		width: 32,
		height: 32,
		justifyContent: 'center',
		alignItems: 'center',
	},
	profileCircle: {
		width: 28,
		height: 28,
		borderRadius: 14,
		justifyContent: 'center',
		alignItems: 'center',
	},
	appTitle: {
		fontSize: 28,
		fontWeight: '700',
		letterSpacing: -0.5,
	},
	settingsButton: {
		width: 32,
		height: 32,
		justifyContent: 'center',
		alignItems: 'center',
	},
	scrollView: {
		flex: 1,
	},
	scrollContent: {
		paddingBottom: Spacing['2xl'],
	},
});
