import { Colors, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ScanScreen() {
	const colorScheme = useColorScheme();
	const isDark = colorScheme === 'dark';
	const backgroundColor = isDark
		? Colors.dark.background
		: Colors.light.background;
	const textColor = isDark ? Colors.dark.text : Colors.light.text;

	return (
		<View style={[styles.container, { backgroundColor }]}>
			<Text style={[styles.title, { color: textColor }]}>
				Camera Scanner
			</Text>
			<Text style={[styles.subtitle, { color: textColor }]}>
				This will open the camera for barcode/food scanning
			</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		padding: 20,
	},
	title: {
		...Typography.title1,
		marginBottom: 12,
	},
	subtitle: {
		...Typography.body,
		textAlign: 'center',
	},
});

