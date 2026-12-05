import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import AppNavigator from '../navigation/AppNavigator';

export default function App() {
  
   return <AppNavigator />;
 
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#F5F5F5',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#B0B0B0',
    textAlign: 'center',
  },
});
