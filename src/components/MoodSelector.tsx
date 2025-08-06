import React from 'react';
import { Smile, Meh, Frown, Heart, Zap, Cloud, Sun, Moon, Star, Coffee } from 'lucide-react';

interface MoodSelectorProps {
  selectedMood: number;
  onMoodSelect: (mood: number) => void;
}

const moodEmojis = [
  { value: 1, icon: Frown, color: 'text-red-400', label: 'Terrible' },
  { value: 2, icon: Frown, color: 'text-red-300', label: 'Bad' },
  { value: 3, icon: Meh, color: 'text-orange-400', label: 'Poor' },
  { value: 4, icon: Meh, color: 'text-orange-300', label: 'Below Average' },
  { value: 5, icon: Meh, color: 'text-yellow-400', label: 'Okay' },
  { value: 6, icon: Smile, color: 'text-yellow-300', label: 'Good' },
  { value: 7, icon: Smile, color: 'text-green-400', label: 'Great' },
  { value: 8, icon: Smile, color: 'text-green-300', label: 'Very Good' },
  { value: 9, icon: Heart, color: 'text-blue-400', label: 'Excellent' },
  { value: 10, icon: Star, color: 'text-purple-400', label: 'Amazing' },
];

export const MoodSelector: React.FC<MoodSelectorProps> = ({ selectedMood, onMoodSelect }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-white/90 text-center">How are you feeling?</h3>
      <div className="grid grid-cols-5 gap-3">
        {moodEmojis.map((mood) => {
          const IconComponent = mood.icon;
          return (
            <button
              key={mood.value}
              onClick={() => onMoodSelect(mood.value)}
              className={`
                p-3 rounded-xl transition-all duration-200 backdrop-blur-sm
                ${selectedMood === mood.value 
                  ? 'bg-white/20 border-2 border-white/40 scale-110' 
                  : 'bg-white/5 border border-white/10 hover:bg-white/10 hover:scale-105'
                }
              `}
            >
              <IconComponent className={`w-6 h-6 mx-auto ${mood.color}`} />
              <span className="text-xs text-white/70 mt-1 block">{mood.value}</span>
            </button>
          );
        })}
      </div>
      {selectedMood > 0 && (
        <p className="text-center text-white/80 text-sm">
          {moodEmojis.find(m => m.value === selectedMood)?.label}
        </p>
      )}
    </div>
  );
};
