import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Prompt } from '../types/prompt';
import { useTheme } from './theme';

interface PromptCardProps {
  prompt: Prompt;
  onCopy: (prompt: Prompt) => void;
  onEdit: (prompt: Prompt) => void;
  onDelete: (prompt: Prompt) => void;
}

export function PromptCard({ prompt, onCopy, onEdit, onDelete }: PromptCardProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
      ]}
    >
      <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
        {prompt.title}
      </Text>

      <Text
        style={[styles.preview, { color: colors.textSecondary }]}
        numberOfLines={3}
      >
        {prompt.content}
      </Text>

      <View style={styles.actions}>
        <TouchableOpacity
          onPress={() => onCopy(prompt)}
          style={[styles.btn, { backgroundColor: colors.primary }]}
          activeOpacity={0.8}
        >
          <Text style={[styles.btnText, { color: colors.primaryText }]}>COPIER</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => onEdit(prompt)}
          style={[styles.btn, { backgroundColor: colors.primaryLight }]}
          activeOpacity={0.8}
        >
          <Text style={[styles.btnText, { color: colors.primary }]}>MODIFIER</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => onDelete(prompt)}
          style={[styles.btn, { backgroundColor: colors.dangerLight }]}
          activeOpacity={0.8}
        >
          <Text style={[styles.btnText, { color: colors.danger }]}>SUPPRIMER</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  preview: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 14,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  btn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
});
