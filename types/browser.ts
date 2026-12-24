export interface BrowserTab {
  id: string;
  url: string;
  title: string;
  canGoBack: boolean;
  canGoForward: boolean;
  isLoading: boolean;
}

export interface QuickShortcut {
  label: string;
  url: string;
}

export const AI_SHORTCUTS: QuickShortcut[] = [
  { label: 'ChatGPT', url: 'https://chatgpt.com' },
  { label: 'Gemini', url: 'https://gemini.google.com' },
  { label: 'Claude', url: 'https://claude.ai' },
  { label: 'Google', url: 'https://www.google.com' },
];
