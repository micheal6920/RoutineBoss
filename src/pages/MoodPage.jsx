import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { MOODS } from '../data/messages';
import { moodStorage } from '../utils/storage';

export default function MoodPage() {
  const { showNotification, addXP } = useApp();
  const today = new Date().toISOString().split('T')[0];
  const [allMoods, setAllMoods] = useState(() => moodStorage.getAll());
  const todayMood = allMoods[today];

  const handleMoodSelect = (m) => {
    if (todayMood) { showNotification("Already logged today's mood!", 'info'); return; }
    moodStorage.set(today, { mood: m.id, emoji: m.emoji, label: m.label, color: m.color });
    setAllMoods(moodStorage.getAll());
    addXP(15, 'mood logged');
    showNotification(`${m.emoji} ${m.label} logged! +15 XP`, 'xp');
  };

  const last30 = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (29 - i));
    const key = d.toISOString().split('T')[0];
    return { date: key, entry: allMoods[key], day: d.getDate() };
  });

  const moodCounts = MOODS.map(m => ({ ...m, count: Object.values(allMoods).filter(e => e.mood === m.id).length }));
  const maxCount = Math.max(...moodCounts.map(m => m.count), 1);

  return (
    <div className="p-4 lg:p-6 pb-20 lg:pb-6 space-y-5">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-2xl lg:text-3xl" style={{ color: '#0f172a' }}>Mood Tracker</h1>
        <p className="text-sm mt-0.5" style={{ color: '#64748b' }}>How are you feeling today? 💭</p>
      </div>

      {/* Today Picker */}
      <div className="rounded-2xl p-5" style={{ background: '#ffffff', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <h3 className="text-sm font-medium text-center mb-4" style={{ color: '#64748b' }}>
          {todayMood ? `Today: ${todayMood.emoji} ${todayMood.label}` : "Log your mood for today"}
        </h3>
        <div className="flex justify-center gap-3 lg:gap-5">
          {MOODS.map(m => (
            <motion.button key={m.id}
              whileHover={{ scale: 1.15, y: -5 }} whileTap={{ scale: 0.9 }}
              onClick={() => handleMoodSelect(m)}
              disabled={!!todayMood}
              className="flex flex-col items-center gap-2 transition-all"
              style={{ opacity: todayMood && todayMood.mood !== m.id ? 0.3 : 1 }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-all"
                style={{
                  background: todayMood?.mood === m.id ? m.color + '20' : '#f8fafc',
                  border: `2px solid ${todayMood?.mood === m.id ? m.color : '#e2e8f0'}`,
                  boxShadow: todayMood?.mood === m.id ? `0 4px 12px ${m.color}30` : 'none',
                }}>
                {m.emoji}
              </div>
              <span className="text-xs font-medium" style={{ color: '#64748b' }}>{m.label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* 30-day Calendar */}
      <div className="rounded-2xl p-4" style={{ background: '#ffffff', border: '1px solid #e2e8f0' }}>
        <h3 className="font-display font-semibold text-sm mb-3" style={{ color: '#0f172a' }}>Last 30 Days</h3>
        <div className="grid grid-cols-10 gap-1.5">
          {last30.map(({ date, entry, day }) => (
            <div key={date}
              className="aspect-square rounded-lg flex items-center justify-center text-xs cursor-default transition-all"
              style={{
                background: entry ? entry.color + '20' : '#f8fafc',
                border: date === today ? `2px solid #6366f1` : `1px solid ${entry ? entry.color + '40' : '#f1f5f9'}`,
              }}
              title={`${date}: ${entry ? entry.label : 'No data'}`}>
              {entry ? entry.emoji : <span style={{ color: '#cbd5e1', fontSize: 10 }}>{day}</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Distribution */}
      <div className="rounded-2xl p-4" style={{ background: '#ffffff', border: '1px solid #e2e8f0' }}>
        <h3 className="font-display font-semibold text-sm mb-4" style={{ color: '#0f172a' }}>Mood Distribution</h3>
        <div className="space-y-3">
          {moodCounts.map(m => (
            <div key={m.id} className="flex items-center gap-3">
              <span className="text-xl w-8 text-center">{m.emoji}</span>
              <div className="flex-1">
                <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: '#f1f5f9' }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: `${(m.count / maxCount) * 100}%` }} transition={{ duration: 0.8 }}
                    className="h-full rounded-full" style={{ background: m.color }} />
                </div>
              </div>
              <span className="text-xs font-mono w-8 text-right" style={{ color: '#94a3b8' }}>{m.count}x</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
