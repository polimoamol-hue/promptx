import { getDatabase } from '../database/db';
import { Prompt } from '../types/prompt';

export async function getAllPrompts(): Promise<Prompt[]> {
  const db = await getDatabase();
  return db.getAllAsync<Prompt>(
    'SELECT id, title, content, created_at, updated_at FROM prompts ORDER BY updated_at DESC, id DESC'
  );
}

export async function getPromptById(id: number): Promise<Prompt | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<Prompt>(
    'SELECT id, title, content, created_at, updated_at FROM prompts WHERE id = ?',
    [id]
  );
  return row ?? null;
}

export async function createPrompt(title: string, content: string): Promise<number> {
  const db = await getDatabase();
  const now = new Date().toISOString();
  const result = await db.runAsync(
    'INSERT INTO prompts (title, content, created_at, updated_at) VALUES (?, ?, ?, ?)',
    [title.trim(), content, now, now]
  );
  return result.lastInsertRowId;
}

export async function updatePrompt(
  id: number,
  title: string,
  content: string
): Promise<void> {
  const db = await getDatabase();
  const now = new Date().toISOString();
  await db.runAsync(
    'UPDATE prompts SET title = ?, content = ?, updated_at = ? WHERE id = ?',
    [title.trim(), content, now, id]
  );
}

export async function deletePrompt(id: number): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM prompts WHERE id = ?', [id]);
}

export async function searchPrompts(query: string): Promise<Prompt[]> {
  const trimmed = query.trim();
  if (!trimmed) {
    return getAllPrompts();
  }
  const db = await getDatabase();
  const pattern = `%${trimmed}%`;
  return db.getAllAsync<Prompt>(
    `SELECT id, title, content, created_at, updated_at
     FROM prompts
     WHERE title LIKE ? COLLATE NOCASE
        OR content LIKE ? COLLATE NOCASE
     ORDER BY updated_at DESC, id DESC`,
    [pattern, pattern]
  );
}
