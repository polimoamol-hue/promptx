import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { AI_SHORTCUTS } from '../types/browser';
import { useTheme } from './theme';

interface BrowserToolbarProps {
  url: string;
  canGoBack: boolean;
  canGoForward: boolean;
  isLoading: boolean;
  onNavigate: (url: string) => void;
  onGoBack: () => void;
  onGoForward: () => void;
  onReload: () => void;
}

export function BrowserToolbar({
  url,
  canGoBack,
  canGoForward,
  isLoading,
  onNavigate,
  onGoBack,
  onGoForward,
  onReload,
}: BrowserToolbarProps) {
  const { colors } = useTheme();
  const [inputUrl, setInputUrl] = useState(url);

  useEffect(() => {
    setInputUrl(url);
  }, [url]);

  const handleSubmit = () => {
    const trimmed = inputUrl.trim();
    if (!trimmed) return;
    if (/^https?:\/\//i.test(trimmed)) {
      onNavigate(trimmed);
    } else if (/^[\w-]+(\.[\w-]+)+/.test(trimmed)) {
      onNavigate(`https://${trimmed}`);
    } else {
      onNavigate(`https://www.google.com/search?q=${encodeURIComponent(trimmed)}`);
    }
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.surface, borderBottomColor: colors.border },
      ]}
    >
      <View style={styles.navRow}>
        <TouchableOpacity
          onPress={onGoBack}
          disabled={!canGoBack}
          style={[
            styles.navBtn,
            {
              backgroundColor: colors.surfaceSecondary,
              opacity: canGoBack ? 1 : 0.4,
            },
          ]}
          accessibilityLabel="Précédent"
        >
          <Text style={[styles.navText, { color: colors.text }]}>◀</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onGoForward}
          disabled={!canGoForward}
          style={[
            styles.navBtn,
            {
              backgroundColor: colors.surfaceSecondary,
              opacity: canGoForward ? 1 : 0.4,
            },
          ]}
          accessibilityLabel="Suivant"
        >
          <Text style={[styles.navText, { color: colors.text }]}>▶</Text>
        </TouchableOpacity>

        <TextInput
          style={[
            styles.urlInput,
            {
              backgroundColor: colors.inputBg,
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
          value={inputUrl}
          onChangeText={setInputUrl}
          onSubmitEditing={handleSubmit}
          placeholder="Entrer une URL ou rechercher..."
          placeholderTextColor={colors.textSecondary}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="url"
          returnKeyType="go"
          selectTextOnFocus
        />

        <TouchableOpacity
          onPress={onReload}
          style={[styles.navBtn, { backgroundColor: colors.surfaceSecondary }]}
          accessibilityLabel="Actualiser"
        >
          <Text style={[styles.navText, { color: colors.primary }]}>
            {isLoading ? '✕' : '↻'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.shortcutsRow}
      >
        {AI_SHORTCUTS.map((item) => (
          <TouchableOpacity
            key={item.label}
            onPress={() => onNavigate(item.url)}
            style={[
              styles.shortcutChip,
              {
                backgroundColor: colors.surfaceSecondary,
                borderColor: colors.border,
              },
            ]}
            activeOpacity={0.75}
          >
            <Text style={[styles.shortcutText, { color: colors.primary }]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
    paddingHorizontal: 10,
    paddingTop: 8,
    paddingBottom: 6,
    gap: 6,
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  navBtn: {
    width: 34,
    height: 36,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navText: {
    fontSize: 14,
    fontWeight: '700',
  },
  urlInput: {
    flex: 1,
    height: 36,
    borderWidth: 1,
    borderRadius: 9,
    paddingHorizontal: 10,
    fontSize: 13,
  },
  shortcutsRow: {
    gap: 6,
    paddingVertical: 2,
  },
  shortcutChip: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  shortcutText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
