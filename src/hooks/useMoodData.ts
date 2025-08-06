import { useState, useEffect } from 'react';
import { MoodEntry } from '../types/mood';

export const useMoodData = () => {
  const [entries, setEntries] = useState<MoodEntry[]>([]);

  useEffect(() => {
    const savedEntries = localStorage.getItem('moodbank-entries');
    if (savedEntries) {
      const parsed = JSON.parse(savedEntries);
      setEntries(parsed.map((entry: any) => ({
        ...entry,
        date: new Date(entry.date)
      })));
    }
  }, []);

  const saveEntries = (newEntries: MoodEntry[]) => {
    setEntries(newEntries);
    localStorage.setItem('moodbank-entries', JSON.stringify(newEntries));
  };

  const addEntry = (entry: Omit<MoodEntry, 'id'>) => {
    const newEntry: MoodEntry = {
      ...entry,
      id: Date.now().toString(),
    };
    const newEntries = [...entries, newEntry];
    saveEntries(newEntries);
  };

  const deleteEntry = (id: string) => {
    const newEntries = entries.filter(entry => entry.id !== id);
    saveEntries(newEntries);
  };

  return {
    entries,
    addEntry,
    deleteEntry
  };
};
