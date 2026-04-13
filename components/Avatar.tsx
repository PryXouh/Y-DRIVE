import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Radii, Typography } from '../constants/theme';

interface AvatarProps {
  initials: string;
  color?: string;
  size?: number;
}

export function Avatar({ initials, color = '#7C6AF5', size = 40 }: AvatarProps) {
  const fontSize = size * 0.35;

  return (
    <View
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color + '28',
          borderColor: color + '50',
        },
      ]}
    >
      <Text style={[styles.initials, { fontSize, color }]}>
        {initials}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  initials: {
    fontWeight: Typography.bold,
    letterSpacing: 0.5,
  },
});
