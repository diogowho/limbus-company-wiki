import React from 'react';
import { TouchableOpacity, Text, StyleSheet, TouchableOpacityProps } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

interface PrimaryButtonProps extends TouchableOpacityProps {
  label: string;
}

export function PrimaryButton({ label, style, ...rest }: PrimaryButtonProps) {
  const { colors, typography } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[styles.button, { backgroundColor: colors.primary }, style]}
      {...rest}
    >
      <Text style={[typography.cardTitle, styles.label]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 46,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  label: {
    color: '#FFFFFF',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});