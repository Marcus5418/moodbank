import React, { useState } from 'react';
import { Brain, Plus, BarChart3, History, Home } from 'lucide-react';
import { GlassCard } from './components/GlassCard';
import { MoodSelector } from './components/MoodSelector';
import { EmotionSelector } from './components/EmotionSelector';
import { ActivitySelector } from './components/ActivitySelector';
import { MoodChart } from './components/MoodChart';
import { MoodStats } from './components/MoodStats';
import { MoodHistory } from './components/MoodHistory';
import { useMoodData } from './hooks/useMoodData';

type Tab = 'home' | 'add' | 'stats' | 'history';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [selectedMood, setSelectedMood] = useState(0);
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);
  const [selectedActivities, setSelectedActivities] = useState<string[]>([]);
  const [note, setNote] = useState('');
  
  const { entries, addEntry } = useMoodData();

  const handleEmotionToggle = (emotion: string) => {
    setSelectedEmotions(prev => 
      prev.includes(emotion) 
        ? prev.filter(e => e !== emotion)
        : [...prev, emotion]
    );
  };

  const handleActivityToggle = (activity: string) => {
    setSelectedActivities(prev => 
      prev.includes(activity) 
        ? prev.filter(a => a !== activity)
        : [...prev, activity]
    );
  };

  const handleSaveEntry = () => {
    if (selectedMood === 0) return;
    
    addEntry({
      mood: selectedMood,
      emotions: selectedEmotions,
      activities: selectedActivities,
      note,
      date: new Date()
    });

    // Reset form
    setSelectedMood(0);
    setSelectedEmotions([]);
    setSelectedActivities([]);
    setNote('');
    setActiveTab('home');
  };

  const tabs = [
    { id: 'home' as Tab, icon: Home, label: 'Home' },
    { id: 'add' as Tab, icon: Plus, label: 'Add Entry' },
    { id: 'stats' as Tab, icon: BarChart3, label: 'Stats' },
    { id: 'history' as Tab, icon: History, label: 'History' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 font-['Inter']">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-10" />
      
      <div className="relative z-10 max-w-md mx-auto min-h-screen flex flex-col">
        {/* Header */}
        <header className="p-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Brain className="w-8 h-8 text-white/90" />
            <h1 className="text-2xl font-bold text-white/90">MoodBank</h1>
          </div>
          <p className="text-white/60 text-sm">Track your emotional journey</p>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-6 pb-24">
          {activeTab === 'home' && (
            <div className="space-y-6">
              <GlassCard className="p-6">
                <h2 className="text-xl font-semibold text-white/90 mb-4">Welcome back!</h2>
                <p className="text-white/70 mb-4">
                  How are you feeling today? Your emotional well-being matters.
                </p>
                <button
                  onClick={() => setActiveTab('add')}
                  className="w-full bg-gradient-to-r from-blue-500/80 to-purple-500/80 backdrop-blur-sm border border-white/20 text-white py-3 rounded-xl font-medium hover:from-blue-500/90 hover:to-purple-500/90 transition-all duration-200"
                >
                  Add Today's Mood
                </button>
              </GlassCard>

              {entries.length > 0 && (
                <>
                  <GlassCard className="p-6">
                    <MoodChart entries={entries} />
                  </GlassCard>
                  
                  <MoodStats entries={entries} />
                </>
              )}
            </div>
          )}

          {activeTab === 'add' && (
            <div className="space-y-6">
              <GlassCard className="p-6">
                <MoodSelector 
                  selectedMood={selectedMood} 
                  onMoodSelect={setSelectedMood} 
                />
              </GlassCard>

              {selectedMood > 0 && (
                <>
                  <GlassCard className="p-6">
                    <EmotionSelector 
                      selectedEmotions={selectedEmotions}
                      onEmotionToggle={handleEmotionToggle}
                    />
                  </GlassCard>

                  <GlassCard className="p-6">
                    <ActivitySelector 
                      selectedActivities={selectedActivities}
                      onActivityToggle={handleActivityToggle}
                    />
                  </GlassCard>

                  <GlassCard className="p-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium text-white/90">Add a note (optional)</h3>
                      <textarea
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="What's on your mind today?"
                        className="w-full h-24 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-3 text-white/90 placeholder-white/50 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400/50"
                      />
                    </div>
                  </GlassCard>

                  <button
                    onClick={handleSaveEntry}
                    className="w-full bg-gradient-to-r from-green-500/80 to-blue-500/80 backdrop-blur-sm border border-white/20 text-white py-4 rounded-xl font-medium hover:from-green-500/90 hover:to-blue-500/90 transition-all duration-200"
                  >
                    Save Mood Entry
                  </button>
                </>
              )}
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="space-y-6">
              <MoodStats entries={entries} />
              
              {entries.length > 0 && (
                <GlassCard className="p-6">
                  <MoodChart entries={entries} />
                </GlassCard>
              )}
            </div>
          )}

          {activeTab === 'history' && (
            <MoodHistory entries={entries} />
          )}
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md">
          <GlassCard className="m-4 p-2">
            <div className="flex justify-around">
              {tabs.map((tab) => {
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                      flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-200
                      ${activeTab === tab.id 
                        ? 'bg-white/20 text-white' 
                        : 'text-white/60 hover:text-white/80 hover:bg-white/10'
                      }
                    `}
                  >
                    <IconComponent className="w-5 h-5" />
                    <span className="text-xs">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </GlassCard>
        </nav>
      </div>
    </div>
  );
}

export default App;
