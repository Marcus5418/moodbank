export interface MoodEntry {
  id: string;
  mood: number; // 1-10 scale
  emotions: string[];
  note: string;
  date: Date;
  activities: string[];
}

export interface MoodStats {
  averageMood: number;
  totalEntries: number;
  streakDays: number;
  mostCommonEmotion: string;
}
