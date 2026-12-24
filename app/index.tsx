import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
  ToastAndroid,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useRouter } from 'expo-router';
import { LogoHeader } from '../components/LogoHeader';
import { SearchBar } from '../components/SearchBar';
import { PromptCard } from '../components/PromptCard';
import { useTheme } from '../components/theme';
import { Prompt } from '../types/prompt';
import { deletePrompt, searchPrompts } from '../services/promptService';
import { copyPromptToClipboard } from '../services/clipboardService';

export default function HomeScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [prompts, setPrompts] = useState<Prompt[]>([]);

  const loadPrompts = useCallback(async (query: string) => {
    try {
      const results = await searchPrompts(query);
      setPrompts(results);
    } catch (error) {
      console.error('Erreur chargement prompts:', error);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadPrompts(searchQuery);
    }, [loadPrompts, searchQuery])
  );

  const handleSearchChange = (text: string) => {
    setSearchQuery(text);
    loadPrompts(text);
  };

  const handleCopy = async (prompt: Prompt) => {
    try {
      await copyPromptToClipboard(prompt.content);
      if (Platform.OS === 'android') {
        ToastAndroid.show('Prompt copié avec succès', ToastAndroid.SHORT);
      } else {
        Alert.alert('Succès', 'Prompt copié avec succès');
      }
    } catch {
      Alert.alert('Erreur', 'Impossible de copier le prompt.');
    }
  };

  const handleEdit = (prompt: Prompt) => {
    router.push(`/edit/${prompt.id}`);
  };

  const handleDelete = (prompt: Prompt) => {
    Alert.alert(
      'Supprimer le prompt',
      `Voulez-vous vraiment supprimer « ${prompt.title} » ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            try {
              await deletePrompt(prompt.id);
              await loadPrompts(searchQuery);
            } catch {
              Alert.alert('Erreur', 'Impossible de supprimer le prompt.');
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <LogoHeader onOpenSettings={() => router.push('/settings')} />

      <View style={styles.controls}>
        <SearchBar value={searchQuery} onChangeText={handleSearchChange} />

        <View style={styles.actionRow}>
          <TouchableOpacity
            onPress={() => router.push('/add')}
            style={[styles.addBtn, { backgroundColor: colors.primary }]}
            activeOpacity={0.85}
          >
            <Text style={[styles.addBtnText, { color: colors.primaryText }]}>
              + Ajouter un prompt
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/browser')}
            style={[
              styles.browserBtn,
              {
                backgroundColor: colors.primaryLight,
                borderColor: colors.primary,
              },
            ]}
            activeOpacity={0.85}
          >
            <Text style={[styles.browserBtnText, { color: colors.primary }]}>
              Navigateur
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={prompts}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <PromptCard
            prompt={item}
            onCopy={handleCopy}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              {searchQuery.trim()
                ? 'Aucun résultat trouvé'
                : 'Aucun prompt enregistré'}
            </Text>
            <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
              {searchQuery.trim()
                ? 'Essayez avec un autre mot-clé.'
                : 'Appuyez sur « Ajouter un prompt » pour créer votre premier prompt.'}
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  controls: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 10,
    gap: 12,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  addBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: {
    fontSize: 15,
    fontWeight: '700',
  },
  browserBtn: {
    height: 48,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  browserBtnText: {
    fontSize: 14,
    fontWeight: '700',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 24,
    flexGrow: 1,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 6,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});
