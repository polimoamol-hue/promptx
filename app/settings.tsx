import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../components/theme';
import { ThemeMode } from '../types/prompt';

const THEME_OPTIONS: { label: string; value: ThemeMode }[] = [
  { label: 'Système', value: 'system' },
  { label: 'Clair', value: 'light' },
  { label: 'Sombre', value: 'dark' },
];

export default function SettingsScreen() {
  const { mode, setMode, colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.section,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Apparence</Text>
        <Text style={[styles.sectionDesc, { color: colors.textSecondary }]}>
          Choisissez le thème de l'application
        </Text>

        <View style={styles.optionsRow}>
          {THEME_OPTIONS.map((option) => {
            const active = mode === option.value;
            return (
              <TouchableOpacity
                key={option.value}
                onPress={() => setMode(option.value)}
                style={[
                  styles.optionBtn,
                  {
                    backgroundColor: active
                      ? colors.primary
                      : colors.surfaceSecondary,
                    borderColor: active ? colors.primary : colors.border,
                  },
                ]}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.optionText,
                    { color: active ? colors.primaryText : colors.text },
                  ]}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View
        style={[
          styles.section,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: colors.text }]}>À propos</Text>
        <Text style={[styles.aboutText, { color: colors.textSecondary }]}>
          PROMPTX v1.0.0 — Bibliothèque personnelle de prompts IA.
        </Text>
        <Text style={[styles.aboutText, { color: colors.textSecondary }]}>
          Stockage 100 % local (SQLite), sans serveur ni connexion Internet requise.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 16,
  },
  section: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  sectionDesc: {
    fontSize: 13,
    marginBottom: 14,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  optionBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  optionText: {
    fontSize: 13,
    fontWeight: '700',
  },
  aboutText: {
    fontSize: 13,
    lineHeight: 20,
    marginTop: 4,
  },
});
