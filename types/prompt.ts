export interface Prompt {
  id: number;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
}

export type ThemeMode = 'system' | 'light' | 'dark';
