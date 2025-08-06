import React from 'react';
import { MoodEntry } from '../types/mood';
import { Calendar, TrendingUp, Heart, Target } from 'lucide-react';
import { GlassCard } from './GlassCard';

interface MoodStatsProps {
  entries: MoodEntry[];
}

export const MoodStats: React.FC<MoodStatsProps> = ({ entries }) => {
  const averageMood = entries.length > 0 
    ? entries.reduce((sum, entry) => sum + entry.mood, 0) / entries.length 
    : 0;

  const mostCommonEmotion = entries.length > 0 
    ? entries
        .flatMap(entry => entry.emotions)
        .reduce((acc, emotion) => {
          acc[emotion] = (acc[emotion] || 0) + 1;
          return acc;
        }, {} as Record<string, number>)
    : {};

  const topEmotion = Object.entries(mostCommonEmotion)
    .sort(([,a], [,b]) => b - a)[0]?.[0] || 'None';

  const currentStreak = calculateStreak(entries);

  const stats = [
    {
      icon: TrendingUp,
      label: 'Average Mood',
      value: averageMood.toFixed(1),
      color: 'text-blue-400'
    },
    {
      icon: Calendar,
      label: 'Total Entries',
      value: entries.length.toString(),
      color: 'text-green-400'
    },
    {
      icon: Target,
      label: 'Current Streak',
      value: `${currentStreak} days`,
      color: 'text-purple-400'
    },
    {
      icon: Heart,
      label: 'Top Emotion',
      value: topEmotion,
      color: 'text-pink-400'
    }
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((stat, index) => {
        const IconComponent = stat.icon;
        return (
          <GlassCard key={index} className="p-4">
            <div className="flex items-center gap-3">
              <IconComponent className={`w-8 h-8 ${stat.color}`} />
              <div>
                <p className="text-white/60 text-sm">{stat.label}</p>
                <p className="text-white/90 text-lg font-semibold">{stat.value}</p>
              </div>
            </div>
          </GlassCard>
        );
      })}
    </div>
  );
};

function calculateStreak(entries: MoodEntry[]): number {
  if (entries.length === 0) return 0;
  
  const sortedEntries = [...entries].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  let streak = 0;
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);
  
  for (const entry of sortedEntries) {
    const entryDate = new Date(entry.date);
    entryDate.setHours(0, 0, 0, 0);
    
    const diffDays = Math.floor((currentDate.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays === streak) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }
  
  return streak;
}
