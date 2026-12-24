import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { BrowserTab } from '../types/browser';
import { useTheme } from './theme';

interface BrowserTabBarProps {
  tabs: BrowserTab[];
  activeTabId: string;
  onSelectTab: (id: string) => void;
  onCloseTab: (id: string) => void;
  onAddTab: () => void;
}

export function BrowserTabBar({
  tabs,
  activeTabId,
  onSelectTab,
  onCloseTab,
  onAddTab,
}: BrowserTabBarProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.surface, borderBottomColor: colors.border },
      ]}
    >
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTabId;
          return (
            <View
              key={tab.id}
              style={[
                styles.tab,
                {
                  backgroundColor: isActive
                    ? colors.primaryLight
                    : colors.surfaceSecondary,
                  borderColor: isActive ? colors.primary : colors.border,
                },
              ]}
            >
              <TouchableOpacity
                onPress={() => onSelectTab(tab.id)}
                style={styles.tabTitleBtn}
                activeOpacity={0.75}
              >
                <Text
                  style={[
                    styles.tabTitle,
                    { color: isActive ? colors.primary : colors.text },
                  ]}
                  numberOfLines={1}
                >
                  {tab.title || 'Nouvel onglet'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => onCloseTab(tab.id)}
                style={styles.closeBtn}
                hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                accessibilityLabel="Fermer l'onglet"
              >
                <Text
                  style={[
                    styles.closeText,
                    { color: isActive ? colors.primary : colors.textSecondary },
                  ]}
                >
                  ✕
                </Text>
              </TouchableOpacity>
            </View>
          );
        })}

        <TouchableOpacity
          onPress={onAddTab}
          style={[
            styles.addBtn,
            { backgroundColor: colors.primary },
          ]}
          accessibilityLabel="Nouvel onglet"
          activeOpacity={0.8}
        >
          <Text style={[styles.addText, { color: colors.primaryText }]}>+</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
    paddingVertical: 6,
  },
  scrollContent: {
    paddingHorizontal: 10,
    alignItems: 'center',
    gap: 6,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingLeft: 10,
    paddingRight: 6,
    height: 34,
    maxWidth: 150,
  },
  tabTitleBtn: {
    flexShrink: 1,
    marginRight: 6,
  },
  tabTitle: {
    fontSize: 12,
    fontWeight: '600',
  },
  closeBtn: {
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  closeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  addBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addText: {
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 20,
  },
});
