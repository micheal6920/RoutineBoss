import { useState } from 'react';
import { motion } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';
import { useApp } from '../context/AppContext';
import { RiBookOpenLine } from 'react-icons/ri';

const MOODS = ['🤩','😊','😐','😔','😭'];

export default function JournalPage() {
  const { addXP, showNotification } = useApp();
  const [text, setText] = useState('');
  const [mood, setMood] = useState('😊');
  const [expanded, setExpanded] = useState(null);
  const [entries, setEntries] = useState(() => {
    try { return JSON.parse(localStorage.getItem('routineboss_journal') || '[]'); } catch { return []; }
  });

  const handleSave = () => {
    if (!text.trim()) return;
    const entry = { id: uuidv4(), text: text.trim(), mood, date: new Date().toISOString().split('T')[0], createdAt: new Date().toISOString() };
    const updated = [entry, ...entries].slice(0, 100);
    setEntries(updated);
    localStorage.setItem('routineboss_journal', JSON.stringify(updated));
    addXP(10, 'journal entry');
    showNotification('✍️ Entry saved! +10 XP', 'xp');
    setText('');
  };

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="p-4 lg:p-6 pb-20 lg:pb-6 space-y-5">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-2xl lg:text-3xl" style={{ color: '#0f172a' }}>Daily Journal</h1>
        <p className="text-sm mt-0.5" style={{ color: '#64748b' }}>Your thoughts, your story. ✍️</p>
      </div>

      {/* Write Entry */}
      <div className="rounded-2xl p-4 space-y-3" style={{ background: '#ffffff', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium" style={{ color: '#64748b' }}>How do you feel?</span>
          <div className="flex gap-1.5">
            {MOODS.map(m => (
              <button key={m} onClick={() => setMood(m)}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-lg transition-all"
                style={mood === m
                  ? { background: '#eef2ff', border: '2px solid #a5b4fc', transform: 'scale(1.15)' }
                  : { background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                {m}
              </button>
            ))}
          </div>
        </div>
        <textarea value={text} onChange={e => setText(e.target.value)}
          placeholder="What's on your mind today? Wins, struggles, random thoughts..."
          rows={5} className="neon-input w-full rounded-xl px-3 py-2.5 text-sm resize-none" />
        <div className="flex items-center justify-between">
          <span className="text-xs" style={{ color: '#94a3b8' }}>{wordCount} words</span>
          <button onClick={handleSave} disabled={!text.trim()}
            className="px-5 py-2 rounded-xl text-sm font-semibold transition-all disabled:opacity-40"
            style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: '#ffffff' }}>
            Save Entry ✨ +10 XP
          </button>
        </div>
      </div>

      {/* Entries */}
      {entries.length === 0 ? (
        <div className="text-center py-12">
          <RiBookOpenLine size={40} style={{ color: '#e2e8f0', margin: '0 auto' }} />
          <p className="mt-3 text-sm" style={{ color: '#94a3b8' }}>No entries yet. Start writing!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {entries.map((entry, i) => (
            <motion.div key={entry.id}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
              className="rounded-2xl p-4 cursor-pointer transition-all hover:shadow-md"
              style={{ background: '#ffffff', border: '1px solid #e2e8f0' }}
              onClick={() => setExpanded(expanded === entry.id ? null : entry.id)}>
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">{entry.mood}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs mb-1" style={{ color: '#94a3b8' }}>
                    {new Date(entry.createdAt).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                  </p>
                  <p className="text-sm" style={{ color: '#334155', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: expanded === entry.id ? 'unset' : 2, WebkitBoxOrient: 'vertical' }}>
                    {entry.text}
                  </p>
                  {entry.text.length > 120 && (
                    <span className="text-xs mt-1 font-medium" style={{ color: '#6366f1' }}>
                      {expanded === entry.id ? 'Show less ↑' : 'Read more ↓'}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
