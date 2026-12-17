export type DifficultyKey = 'easy' | 'medium' | 'hard' | 'expert';

export const DIFFICULTY_PRESETS: Record<DifficultyKey, { label: string; cols: number; rows: number; previewMs: number }> = {
  easy: { label: 'Easy', cols: 4, rows: 3, previewMs: 5000 },
  medium: { label: 'Medium', cols: 4, rows: 4, previewMs: 3000 },
  hard: { label: 'Hard', cols: 6, rows: 4, previewMs: 1500 },
  expert: { label: 'Expert', cols: 6, rows: 6, previewMs: 0 },
};


