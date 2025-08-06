import React from 'react';
import { MoodEntry } from '../types/mood';
import { GlassCard } from './GlassCard';
import { Calendar, MessageCircle, Activity } from 'lucide-react';

interface MoodHistoryProps {
  entries: MoodEntry[];
}

export const MoodHistory: React.FC<MoodHistoryProps> = ({ entries }) => {
  const sortedEntries = [...entries].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const recentEntries = sortedEntries.slice(0, 5);

  const getMoodColor = (mood: number) => {
    if (mood <= 3) return 'text-red-400';
    if (mood <= 5) return 'text-orange-400';
    if (mood <= 7) return 'text-yellow-400';
    if (mood <= 8) return 'text-green-400';
    return 'text-blue-400';
  };

  const getMoodBg = (mood: number) => {
    if (mood <= 3) return 'bg-red-400/20';
    if (mood <= 5) return 'bg-orange-400/20';
    if (mood <= 7) return 'bg-yellow-400/20';
    if (mood <= 8) return 'bg-green-400/20';
    return 'bg-blue-400/20';
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-white/90">Recent Entries</h3>
      <div className="space-y-3">
        {recentEntries.map((entry) => (
          <GlassCard key={entry.id} className="p-4">
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-full ${getMoodBg(entry.mood)} flex items-center justify-center`}>
                <span className={`text-lg font-bold ${getMoodColor(entry.mood)}`}>
                  {entry.mood}
                </span>
              </div>
              
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2 text-white/60 text-sm">
                  <Calendar className="w-4 h-4" />
                  {new Date(entry.date).toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
                
                {entry.emotions.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {entry.emotions.slice(0, 3).map((emotion) => (
                      <span
                        key={emotion}
                        className="px-2 py-1 bg-white/10 rounded-full text-xs text-white/80"
                      >
                        {emotion}
                      </span>
                    ))}
                    {entry.emotions.length > 3 && (
                      <span className="px-2 py-1 bg-white/10 rounded-full text-xs text-white/60">
                        +{entry.emotions.length - 3} more
                      </span>
                    )}
                  </div>
                )}
                
                {entry.note && (
                  <div className="flex items-start gap-2">
                    <MessageCircle className="w-4 h-4 text-white/60 mt-0.5 flex-shrink-0" />
                    <p className="text-white/80 text-sm">{entry.note}</p>
                  </div>
                )}
                
                {entry.activities.length > 0 && (
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-white/60" />
                    <div className="flex flex-wrap gap-1">
                      {entry.activities.map((activity) => (
                        <span
                          key={activity}
                          className="px-2 py-1 bg-green-400/20 rounded-full text-xs text-green-200"
                        >
                          {activity}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </GlassCard>
        ))}
        
        {entries.length === 0 && (
          <GlassCard className="p-8 text-center">
            <p className="text-white/60">No mood entries yet. Start tracking your mood today!</p>
          </GlassCard>
        )}
      </div>
    </div>
  );
};
