import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

interface CardProps extends ViewProps {
  shadow?: boolean;
}

export function Card({ shadow = false, style, children, ...rest }: CardProps) {
  const { colors, isDark } = useTheme();

  const cardStyle = [
    styles.base,
    {
      backgroundColor: shadow ? colors.surfaceElevated : colors.surface,
      borderColor: colors.border,
    },
    shadow && !isDark && styles.lightShadow,
    style,
  ];

  return (
    <View style={cardStyle} {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 14,
  },
  lightShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
});