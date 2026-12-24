import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from './theme';

interface LogoHeaderProps {
  onOpenSettings: () => void;
}

export function LogoHeader({ onOpenSettings }: LogoHeaderProps) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { borderBottomColor: colors.border }]}>
      <View style={styles.brandRow}>
        <View style={[styles.logoBadge, { backgroundColor: colors.primary }]}>
          <Text style={[styles.logoBadgeText, { color: colors.primaryText }]}>PX</Text>
        </View>
        <View>
          <Text style={[styles.title, { color: colors.text }]}>PROMPTX</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Bibliothèque de prompts
          </Text>
        </View>
      </View>

      <TouchableOpacity
        onPress={onOpenSettings}
        style={[styles.settingsBtn, { backgroundColor: colors.surfaceSecondary }]}
        accessibilityLabel="Paramètres"
        activeOpacity={0.7}
      >
        <Text style={[styles.settingsText, { color: colors.primary }]}>Paramètres</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoBadge: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoBadgeText: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  subtitle: {
    fontSize: 12,
    marginTop: 1,
  },
  settingsBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  settingsText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
