import React from 'react';

interface EmotionSelectorProps {
  selectedEmotions: string[];
  onEmotionToggle: (emotion: string) => void;
}

const emotions = [
  'Happy', 'Sad', 'Anxious', 'Excited', 'Calm', 'Stressed',
  'Grateful', 'Angry', 'Peaceful', 'Overwhelmed', 'Confident', 'Lonely',
  'Energetic', 'Tired', 'Hopeful', 'Frustrated', 'Content', 'Worried'
];

export const EmotionSelector: React.FC<EmotionSelectorProps> = ({ 
  selectedEmotions, 
  onEmotionToggle 
}) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-white/90">What emotions are you experiencing?</h3>
      <div className="flex flex-wrap gap-2">
        {emotions.map((emotion) => (
          <button
            key={emotion}
            onClick={() => onEmotionToggle(emotion)}
            className={`
              px-3 py-2 rounded-full text-sm transition-all duration-200 backdrop-blur-sm
              ${selectedEmotions.includes(emotion)
                ? 'bg-blue-400/30 border border-blue-300/50 text-blue-100'
                : 'bg-white/10 border border-white/20 text-white/80 hover:bg-white/20'
              }
            `}
          >
            {emotion}
          </button>
        ))}
      </div>
    </div>
  );
};
