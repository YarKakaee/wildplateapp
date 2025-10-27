import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
	const colorScheme = useColorScheme();
	const isDark = colorScheme === 'dark';

	return (
		<Tabs
			screenOptions={{
				tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
				tabBarInactiveTintColor:
					Colors[colorScheme ?? 'light'].tabIconDefault,
				headerShown: false,
				tabBarButton: HapticTab,
				tabBarStyle: {
					height: Platform.OS === 'ios' ? 88 : 70,
					paddingTop: 8,
					paddingBottom: Platform.OS === 'ios' ? 34 : 8,
					borderTopWidth: 0.5,
					borderTopColor: isDark
						? 'rgba(255, 255, 255, 0.1)'
						: 'rgba(0, 0, 0, 0.1)',
					backgroundColor: isDark ? '#000000' : '#FFFFFF',
				},
			}}
		>
			<Tabs.Screen
				name="index"
				options={{
					title: 'Home',
					tabBarIcon: ({ color }) => (
						<IconSymbol size={22} name="house.fill" color={color} />
					),
				}}
			/>
			<Tabs.Screen
				name="scan"
				options={{
					title: 'Scan',
					tabBarIcon: ({ color }) => (
						<IconSymbol
							size={22}
							name="camera.fill"
							color={color}
						/>
					),
				}}
			/>
			<Tabs.Screen
				name="history"
				options={{
					title: 'History',
					tabBarIcon: ({ color }) => (
						<IconSymbol size={22} name="clock.fill" color={color} />
					),
				}}
			/>
			<Tabs.Screen
				name="learn"
				options={{
					title: 'Learn',
					tabBarIcon: ({ color }) => (
						<IconSymbol size={22} name="book.fill" color={color} />
					),
				}}
			/>
			<Tabs.Screen
				name="profile"
				options={{
					title: 'Profile',
					tabBarIcon: ({ color }) => (
						<IconSymbol
							size={22}
							name="person.fill"
							color={color}
						/>
					),
				}}
			/>
		</Tabs>
	);
}
