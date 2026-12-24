import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  BackHandler,
  Platform,
} from 'react-native';
import { WebView, WebViewNavigation } from 'react-native-webview';
import { BrowserTab } from '../types/browser';
import { BrowserTabBar } from '../components/BrowserTabBar';
import { BrowserToolbar } from '../components/BrowserToolbar';
import { useTheme } from '../components/theme';

const DEFAULT_URL = 'https://www.google.com';

function createTab(url = DEFAULT_URL): BrowserTab {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    url,
    title: 'Nouvel onglet',
    canGoBack: false,
    canGoForward: false,
    isLoading: false,
  };
}

export default function BrowserScreen() {
  const { colors } = useTheme();
  const [tabs, setTabs] = useState<BrowserTab[]>(() => [createTab()]);
  const [activeTabId, setActiveTabId] = useState<string>(() => tabs[0].id);
  const webViewRefs = useRef<Record<string, WebView<any> | null>>({});

  const activeTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];

  useEffect(() => {
    if (Platform.OS !== 'android') return;

    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (activeTab?.canGoBack) {
        webViewRefs.current[activeTab.id]?.goBack();
        return true;
      }
      return false;
    });

    return () => subscription.remove();
  }, [activeTab]);

  const updateTab = (id: string, patch: Partial<BrowserTab>) => {
    setTabs((prev) =>
      prev.map((tab) => (tab.id === id ? { ...tab, ...patch } : tab))
    );
  };

  const handleAddTab = () => {
    const newTab = createTab();
    setTabs((prev) => [...prev, newTab]);
    setActiveTabId(newTab.id);
  };

  const handleCloseTab = (id: string) => {
    setTabs((prev) => {
      if (prev.length === 1) {
        const replacement = createTab();
        setActiveTabId(replacement.id);
        return [replacement];
      }
      const index = prev.findIndex((t) => t.id === id);
      const next = prev.filter((t) => t.id !== id);
      if (id === activeTabId) {
        const nextActive = next[Math.max(0, index - 1)];
        setActiveTabId(nextActive.id);
      }
      return next;
    });
  };

  const handleNavigate = (url: string) => {
    if (!activeTab) return;
    updateTab(activeTab.id, { url });
  };

  const handleGoBack = () => {
    if (activeTab?.canGoBack) {
      webViewRefs.current[activeTab.id]?.goBack();
    }
  };

  const handleGoForward = () => {
    if (activeTab?.canGoForward) {
      webViewRefs.current[activeTab.id]?.goForward();
    }
  };

  const handleReload = () => {
    if (!activeTab) return;
    if (activeTab.isLoading) {
      webViewRefs.current[activeTab.id]?.stopLoading();
    } else {
      webViewRefs.current[activeTab.id]?.reload();
    }
  };

  const handleNavigationStateChange = (
    tabId: string,
    navState: WebViewNavigation
  ) => {
    updateTab(tabId, {
      url: navState.url || DEFAULT_URL,
      title: navState.title || navState.url || 'Chargement...',
      canGoBack: navState.canGoBack,
      canGoForward: navState.canGoForward,
      isLoading: navState.loading,
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <BrowserTabBar
        tabs={tabs}
        activeTabId={activeTab.id}
        onSelectTab={setActiveTabId}
        onCloseTab={handleCloseTab}
        onAddTab={handleAddTab}
      />

      <BrowserToolbar
        url={activeTab.url}
        canGoBack={activeTab.canGoBack}
        canGoForward={activeTab.canGoForward}
        isLoading={activeTab.isLoading}
        onNavigate={handleNavigate}
        onGoBack={handleGoBack}
        onGoForward={handleGoForward}
        onReload={handleReload}
      />

      <View style={styles.webViewContainer}>
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab.id;
          return (
            <View
              key={tab.id}
              style={[
                styles.webViewWrapper,
                { display: isActive ? 'flex' : 'none' },
              ]}
            >
              <WebView
                ref={(ref) => {
                  webViewRefs.current[tab.id] = ref;
                }}
                source={{ uri: tab.url }}
                onNavigationStateChange={(navState) =>
                  handleNavigationStateChange(tab.id, navState)
                }
                javaScriptEnabled
                domStorageEnabled
                sharedCookiesEnabled
                allowsBackForwardNavigationGestures
                startInLoadingState
              />
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webViewContainer: {
    flex: 1,
  },
  webViewWrapper: {
    flex: 1,
  },
});
