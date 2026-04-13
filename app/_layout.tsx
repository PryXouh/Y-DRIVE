import { Stack } from 'expo-router';
import { View } from 'react-native';
import { Colors } from '../constants/theme';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: Colors.surface1 },
        animation: 'slide_from_right',
      }}
    />
  );
}
