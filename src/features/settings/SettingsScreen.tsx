import React, { useState } from 'react';
import { View, Text, Switch, Pressable, StyleSheet } from 'react-native';

export default function SettingsScreen() {
    const [language, setLanguage] = useState<'pt' | 'en'>('pt');
    const [darkMode, setDarkMode] = useState(true);
    const [notifications, setNotifications] = useState(true);

    return (
        <View style={[styles.container, darkMode ? styles.dark : styles.light]}>
        <Text style={[styles.title, darkMode ? styles.textLight : styles.textDark]}>
            {language === 'pt' ? 'Configurações' : 'Settings'}
        </Text>
        <View style={styles.row}>
        <Text style={darkMode ? styles.textLight : styles.textDark}>
          {language === 'pt' ? 'Idioma' : 'Language'}
        </Text>
        <View style={styles.langButtons}>
          <Pressable
            onPress={() => setLanguage('pt')}
            style={[styles.langButton, language === 'pt' && styles.langButtonActive]}
          >
            <Text style={styles.langText}>PT</Text>
          </Pressable>
          <Pressable
            onPress={() => setLanguage('en')}
            style={[styles.langButton, language === 'en' && styles.langButtonActive]}
          >
            <Text style={styles.langText}>EN</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.row}>
        <Text style={darkMode ? styles.textLight : styles.textDark}>
          {language === 'pt' ? 'Modo escuro' : 'Dark mode'}
        </Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>

      <View style={styles.row}>
        <Text style={darkMode ? styles.textLight : styles.textDark}>
          {language === 'pt' ? 'Notificações' : 'Notifications'}
        </Text>
        <Switch value={notifications} onValueChange={setNotifications} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 24,
  },
  dark: {
    backgroundColor: '#121212',
  },
  light: {
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textLight: {
    color: '#F5F5F5',
    fontSize: 16,
  },
  textDark: {
    color: '#121212',
    fontSize: 16,
  },
  langButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  langButton: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#333333',
  },
  langButtonActive: {
    backgroundColor: '#C8102E',
  },
  langText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});