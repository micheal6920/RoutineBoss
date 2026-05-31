import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/messages';
import { RiAddLine, RiFireLine, RiDeleteBinLine, RiTrophyLine } from 'react-icons/ri';

const EMOJIS = ['🔥','💪','📚','🧘','🏃','☕','🎯','💻','🎨','🌿','💊','🌅','🚴','🎵','✍️'];

export default function HabitsPage() {
  const { habits, addHabit, deleteHabit, completeHabit } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', emoji: '🔥', category: 'personal', targetDays: 30 });
  const today = new Date().toISOString().split('T')[0];

  const handleAdd = () => {
    if (!form.name.trim()) return;
    addHabit({ id: uuidv4(), ...form, completedDays: [], streak: 0, longestStreak: 0, createdAt: new Date().toISOString() });
    setForm({ name: '', emoji: '🔥', category: 'personal', targetDays: 30 });
    setShowForm(false);
  };

  return (
    <div className="p-4 lg:p-6 pb-20 lg:pb-6 space-y-5">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl lg:text-3xl" style={{ color: '#0f172a' }}>Habits</h1>
          <p className="text-sm mt-0.5" style={{ color: '#64748b' }}>Build streaks. Build life. 🔥</p>
        </div>
        <button onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
          style={{ background: 'linear-gradient(135deg,#f59e0b,#ec4899)', color: '#ffffff' }}>
          <RiAddLine size={18} /> New Habit
        </button>
      </div>

      {/* Add Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="rounded-2xl p-4 space-y-3"
            style={{ background: '#fffbeb', border: '1px solid #fcd34d' }}>
            <h3 className="font-semibold text-sm" style={{ color: '#92400e' }}>New Habit</h3>
            <div className="flex gap-2">
              <select value={form.emoji} onChange={e => setForm(f => ({ ...f, emoji: e.target.value }))}
                className="neon-input rounded-xl px-2 py-2 text-sm w-14 text-center">
                {EMOJIS.map(e => <option key={e} value={e}>{e}</option>)}
              </select>
              <input type="text" placeholder="Habit name (e.g. 'Meditate 10 min')"
                value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                onKeyDown={e => e.key === 'Enter' && handleAdd()}
                className="neon-input flex-1 rounded-xl px-3 py-2 text-sm" autoFocus />
            </div>
            <div className="flex gap-2">
              <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                className="neon-input flex-1 rounded-xl px-3 py-2 text-sm">
                {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.emoji} {c.label}</option>)}
              </select>
              <div className="flex items-center gap-2">
                <span className="text-xs" style={{ color: '#64748b' }}>Goal:</span>
                <input type="number" value={form.targetDays}
                  onChange={e => setForm(f => ({ ...f, targetDays: parseInt(e.target.value) || 30 }))}
                  className="neon-input w-16 rounded-xl px-2 py-2 text-sm text-center" min="1" max="365" />
                <span className="text-xs" style={{ color: '#64748b' }}>days</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowForm(false)}
                className="flex-1 py-2 rounded-xl text-sm"
                style={{ background: '#ffffff', border: '1px solid #e2e8f0', color: '#64748b' }}>Cancel</button>
              <button onClick={handleAdd}
                className="flex-1 py-2 rounded-xl text-sm font-semibold"
                style={{ background: 'linear-gradient(135deg,#f59e0b,#ec4899)', color: '#ffffff' }}>Add Habit</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty State */}
      {habits.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-5xl mb-3">🔥</div>
          <p className="font-display text-lg font-semibold" style={{ color: '#334155' }}>No habits yet!</p>
          <p className="text-sm mt-1" style={{ color: '#94a3b8' }}>Streaks don't build themselves.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {habits.map((habit, i) => {
            const checkedToday = habit.completedDays?.includes(today);
            const totalDone = habit.completedDays?.length || 0;
            const progress = habit.targetDays ? Math.min(Math.round((totalDone / habit.targetDays) * 100), 100) : 0;
            const category = CATEGORIES.find(c => c.id === habit.category);
            const last7 = Array.from({ length: 7 }, (_, i) => {
              const d = new Date(); d.setDate(d.getDate() - (6 - i));
              return d.toISOString().split('T')[0];
            });

            return (
              <motion.div key={habit.id}
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                className="rounded-2xl p-4 transition-all"
                style={{
                  background: '#ffffff', border: '1px solid #e2e8f0',
                  borderLeft: checkedToday ? '3px solid #10b981' : '3px solid #e2e8f0',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
                }}>
                <div className="flex items-start gap-3">

                  {/* Check Button */}
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                    onClick={() => completeHabit(habit.id)}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 transition-all"
                    style={checkedToday
                      ? { background: '#f0fdf4', border: '1px solid #86efac' }
                      : { background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                    {checkedToday ? '✅' : habit.emoji}
                  </motion.button>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm" style={{ color: '#0f172a' }}>{habit.name}</span>
                      {checkedToday && <span className="text-xs font-medium" style={{ color: '#10b981' }}>Done today! 🎉</span>}
                    </div>

                    <div className="flex items-center gap-3 mt-1.5">
                      <div className="flex items-center gap-1">
                        <RiFireLine size={13} style={{ color: '#f59e0b' }} />
                        <span className="text-xs font-mono font-semibold" style={{ color: (habit.streak || 0) > 0 ? '#f59e0b' : '#94a3b8' }}>
                          {habit.streak || 0}d
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <RiTrophyLine size={13} style={{ color: '#d97706' }} />
                        <span className="text-xs" style={{ color: '#94a3b8' }}>{habit.longestStreak || 0}d best</span>
                      </div>
                      {category && <span className="text-xs font-medium" style={{ color: category.color }}>{category.emoji} {category.label}</span>}
                    </div>

                    {/* 7-day mini dots */}
                    <div className="flex gap-1 mt-2">
                      {last7.map((date, di) => {
                        const done = habit.completedDays?.includes(date);
                        const isToday = date === today;
                        return (
                          <div key={di}
                            className="w-6 h-6 rounded-md text-xs flex items-center justify-center font-medium"
                            style={done
                              ? { background: '#f59e0b', color: '#ffffff' }
                              : isToday
                              ? { border: '1.5px solid #f59e0b', color: '#f59e0b' }
                              : { background: '#f1f5f9', color: '#94a3b8' }}
                            title={date}>
                            {done ? '✓' : new Date(date + 'T12:00').toLocaleDateString('en-US', { weekday: 'narrow' })}
                          </div>
                        );
                      })}
                    </div>

                    {/* Progress bar */}
                    {habit.targetDays && (
                      <div className="mt-2">
                        <div className="flex justify-between text-xs mb-1" style={{ color: '#94a3b8' }}>
                          <span>{totalDone}/{habit.targetDays} days</span>
                          <span>{progress}%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: '#f1f5f9' }}>
                          <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.8 }}
                            className="h-full rounded-full"
                            style={{ background: 'linear-gradient(90deg,#f59e0b,#ec4899)' }} />
                        </div>
                      </div>
                    )}
                  </div>

                  <button onClick={() => deleteHabit(habit.id)}
                    className="flex-shrink-0 transition-colors hover:text-red-400"
                    style={{ color: '#cbd5e1' }}>
                    <RiDeleteBinLine size={16} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
