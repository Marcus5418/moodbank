import React from 'react';
import { Coffee, Book, Music, Dumbbell, Users, Gamepad2, Palette, Camera } from 'lucide-react';

interface ActivitySelectorProps {
  selectedActivities: string[];
  onActivityToggle: (activity: string) => void;
}

const activities = [
  { name: 'Exercise', icon: Dumbbell },
  { name: 'Reading', icon: Book },
  { name: 'Music', icon: Music },
  { name: 'Social', icon: Users },
  { name: 'Gaming', icon: Gamepad2 },
  { name: 'Art', icon: Palette },
  { name: 'Photography', icon: Camera },
  { name: 'Coffee', icon: Coffee },
];

export const ActivitySelector: React.FC<ActivitySelectorProps> = ({ 
  selectedActivities, 
  onActivityToggle 
}) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-white/90">What activities did you do?</h3>
      <div className="grid grid-cols-4 gap-3">
        {activities.map((activity) => {
          const IconComponent = activity.icon;
          return (
            <button
              key={activity.name}
              onClick={() => onActivityToggle(activity.name)}
              className={`
                p-3 rounded-xl transition-all duration-200 backdrop-blur-sm flex flex-col items-center gap-2
                ${selectedActivities.includes(activity.name)
                  ? 'bg-green-400/30 border border-green-300/50 text-green-100'
                  : 'bg-white/10 border border-white/20 text-white/80 hover:bg-white/20'
                }
              `}
            >
              <IconComponent className="w-5 h-5" />
              <span className="text-xs">{activity.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
