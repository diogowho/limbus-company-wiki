import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { PrimaryButton } from '../../common/components/PrimaryButton';

export function HomeScreen() {
  const { colors, typography } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[typography.screenTitle, { color: colors.textPrimary, marginBottom: 16 }]}>
        Hello Manager ESQUIREEEE!!!!!!!!!!!.
      </Text>
      <PrimaryButton label="testetestestestestestestse" onPress={() => {console.log('o botao pelo menos funciona hahahahhaha');}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
});