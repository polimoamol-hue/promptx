import * as Clipboard from 'expo-clipboard';

export async function copyPromptToClipboard(content: string): Promise<void> {
  await Clipboard.setStringAsync(content);
}
