import React from 'react';
import { MoodEntry } from '../types/mood';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MoodChartProps {
  entries: MoodEntry[];
}

export const MoodChart: React.FC<MoodChartProps> = ({ entries }) => {
  const last7Days = entries.slice(-7);
  const maxMood = 10;
  
  const getTrend = () => {
    if (last7Days.length < 2) return 'stable';
    const recent = last7Days.slice(-3).reduce((sum, entry) => sum + entry.mood, 0) / 3;
    const previous = last7Days.slice(0, -3).reduce((sum, entry) => sum + entry.mood, 0) / (last7Days.length - 3);
    
    if (recent > previous + 0.5) return 'up';
    if (recent < previous - 0.5) return 'down';
    return 'stable';
  };

  const trend = getTrend();
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendColor = trend === 'up' ? 'text-green-400' : trend === 'down' ? 'text-red-400' : 'text-yellow-400';

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-white/90">Mood Trend (Last 7 Days)</h3>
        <div className={`flex items-center gap-1 ${trendColor}`}>
          <TrendIcon className="w-4 h-4" />
          <span className="text-sm capitalize">{trend}</span>
        </div>
      </div>
      
      <div className="relative h-32 flex items-end justify-between gap-2">
        {last7Days.map((entry, index) => {
          const height = (entry.mood / maxMood) * 100;
          const date = new Date(entry.date);
          
          return (
            <div key={entry.id} className="flex-1 flex flex-col items-center gap-2">
              <div 
                className="w-full bg-gradient-to-t from-blue-400/60 to-purple-400/60 rounded-t-lg backdrop-blur-sm border border-white/20 transition-all duration-300 hover:from-blue-400/80 hover:to-purple-400/80"
                style={{ height: `${height}%` }}
              />
              <div className="text-center">
                <div className="text-xs text-white/60">
                  {date.toLocaleDateString('en-US', { weekday: 'short' })}
                </div>
                <div className="text-sm text-white/80 font-medium">{entry.mood}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
