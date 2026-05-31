import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';
import { useApp } from '../../context/AppContext';
import { useVoiceInput } from '../../hooks';
import { TIME_SECTIONS, CATEGORIES, PRIORITIES, TASK_EMOJIS } from '../../data/messages';
import { RiCloseLine, RiMicLine, RiMic2Line } from 'react-icons/ri';

const S = {
  modal:    { background: '#ffffff', border: '1px solid #e2e8f0', boxShadow: '0 24px 48px rgba(0,0,0,0.12)' },
  header:   { borderBottom: '1px solid #f1f5f9' },
  footer:   { borderTop: '1px solid #f1f5f9' },
  label:    { color: '#64748b', fontSize: 11, display: 'block', marginBottom: 6, fontWeight: 500 },
  btnBase:  { border: '1px solid #e2e8f0', background: '#f8fafc', color: '#64748b', borderRadius: 10, padding: '8px 12px', fontSize: 12, transition: 'all 0.15s' },
  btnActive:{ border: '1px solid #a5b4fc', background: '#eef2ff', color: '#6366f1', borderRadius: 10, padding: '8px 12px', fontSize: 12, fontWeight: 600 },
  emojiBtn: { background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 },
};

export default function TaskModal({ task = null, onClose }) {
  const { addTask, updateTask, showNotification } = useApp();

  const [form, setForm] = useState({
    title:      task?.title    || '',
    emoji:      task?.emoji    || '📝',
    section:    task?.section  || 'morning',
    category:   task?.category || 'personal',
    priority:   task?.priority || 'medium',
    repeat:     task?.repeat   || 'none',
    customDays: task?.customDays || [],
    time:       task?.time     || '',
    notes:      task?.notes    || '',
    date:       task?.date     || new Date().toISOString().split('T')[0],
  });

  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const { isListening, supported: voiceSupported, start: startListening } = useVoiceInput({
    onResult: useCallback((text) => setForm(f => ({ ...f, title: text })), []),
  });

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleSubmit = () => {
    if (!form.title.trim()) { showNotification('⚠️ Task title is required!', 'info'); return; }
    if (task) {
      updateTask(task.id, form);
      showNotification('✏️ Task updated!', 'success');
    } else {
      addTask({ id: uuidv4(), ...form, completed: false, createdAt: new Date().toISOString(), completedAt: null });
      showNotification('✅ Task added!', 'success');
    }
    onClose();
  };

  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Overlay */}
        <div className="absolute inset-0" style={{ background: 'rgba(15,23,42,0.4)', backdropFilter: 'blur(4px)' }} />

        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 16 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 16 }}
          onClick={e => e.stopPropagation()}
          className="relative rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
          style={S.modal}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-5" style={S.header}>
            <h2 className="font-display font-bold text-lg" style={{ color: '#0f172a' }}>
              {task ? '✏️ Edit Task' : '➕ New Task'}
            </h2>
            <button onClick={onClose} className="rounded-lg p-1.5 transition-colors hover:bg-slate-100"
              style={{ color: '#94a3b8' }}>
              <RiCloseLine size={20} />
            </button>
          </div>

          <div className="p-5 space-y-4">
            {/* Title + Emoji + Voice */}
            <div>
              <label style={S.label}>Task Title</label>
              <div className="flex gap-2">
                <button onClick={() => setShowEmojiPicker(!showEmojiPicker)} style={S.emojiBtn}>
                  {form.emoji}
                </button>
                <input
                  type="text" value={form.title}
                  onChange={e => set('title', e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                  placeholder="What needs to be done?"
                  className="neon-input flex-1 rounded-xl px-3 py-2 text-sm"
                  autoFocus
                />
                {voiceSupported && (
                  <button
                    onClick={startListening}
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all flex-shrink-0"
                    style={isListening
                      ? { background: '#fef2f2', border: '1px solid #fca5a5', color: '#dc2626' }
                      : { background: '#f8fafc', border: '1px solid #e2e8f0', color: '#94a3b8' }}
                  >
                    {isListening ? <RiMic2Line size={18} /> : <RiMicLine size={18} />}
                  </button>
                )}
              </div>

              {/* Emoji Picker */}
              <AnimatePresence>
                {showEmojiPicker && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                    className="mt-2 rounded-xl p-3 grid grid-cols-10 gap-1"
                    style={{ background: '#f8fafc', border: '1px solid #e2e8f0' }}
                  >
                    {TASK_EMOJIS.map(emoji => (
                      <button key={emoji}
                        onClick={() => { set('emoji', emoji); setShowEmojiPicker(false); }}
                        className="w-7 h-7 flex items-center justify-center rounded-lg text-base hover:bg-indigo-50 transition-colors"
                      >{emoji}</button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Time Section */}
            <div>
              <label style={S.label}>Time of Day</label>
              <div className="grid grid-cols-3 gap-2">
                {TIME_SECTIONS.map(s => (
                  <button key={s.id} onClick={() => set('section', s.id)}
                    className="py-2 px-2 rounded-xl text-xs text-center transition-all"
                    style={form.section === s.id ? S.btnActive : S.btnBase}>
                    {s.emoji} {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Category + Priority */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label style={S.label}>Category</label>
                <select value={form.category} onChange={e => set('category', e.target.value)}
                  className="neon-input w-full rounded-xl px-3 py-2 text-sm">
                  {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.emoji} {c.label}</option>)}
                </select>
              </div>
              <div>
                <label style={S.label}>Priority</label>
                <div className="flex gap-2">
                  {PRIORITIES.map(p => (
                    <button key={p.id} onClick={() => set('priority', p.id)}
                      className="flex-1 py-2 rounded-xl text-xs transition-all border"
                      style={form.priority === p.id
                        ? { color: p.color, borderColor: p.color + '60', background: p.color + '15', fontWeight: 600 }
                        : { color: '#94a3b8', borderColor: '#e2e8f0', background: '#f8fafc' }}>
                      {p.icon}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Date + Time */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label style={S.label}>Date</label>
                <input type="date" value={form.date} onChange={e => set('date', e.target.value)}
                  className="neon-input w-full rounded-xl px-3 py-2 text-sm" />
              </div>
              <div>
                <label style={S.label}>Time (optional)</label>
                <input type="time" value={form.time} onChange={e => set('time', e.target.value)}
                  className="neon-input w-full rounded-xl px-3 py-2 text-sm" />
              </div>
            </div>

            {/* Repeat */}
            <div>
              <label style={S.label}>Repeat</label>
              <div className="flex flex-wrap gap-2">
                {['none','daily','weekly','monthly','custom'].map(r => (
                  <button key={r} onClick={() => set('repeat', r)}
                    className="px-3 py-1.5 rounded-lg text-xs capitalize transition-all"
                    style={form.repeat === r
                      ? { background: '#ede9fe', border: '1px solid #c4b5fd', color: '#7c3aed', fontWeight: 600 }
                      : S.btnBase}>
                    {r}
                  </button>
                ))}
              </div>
              {form.repeat === 'custom' && (
                <div className="flex gap-2 mt-2">
                  {DAYS.map((d, i) => (
                    <button key={i}
                      onClick={() => {
                        const days = form.customDays.includes(i)
                          ? form.customDays.filter(x => x !== i)
                          : [...form.customDays, i];
                        set('customDays', days);
                      }}
                      className="w-8 h-8 rounded-lg text-xs transition-all"
                      style={form.customDays.includes(i)
                        ? { background: '#ede9fe', border: '1px solid #c4b5fd', color: '#7c3aed', fontWeight: 600 }
                        : S.btnBase}>
                      {d[0]}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notes */}
            <div>
              <label style={S.label}>Notes (optional)</label>
              <textarea value={form.notes} onChange={e => set('notes', e.target.value)}
                placeholder="Any details..." rows={2}
                className="neon-input w-full rounded-xl px-3 py-2 text-sm resize-none" />
            </div>
          </div>

          {/* Footer */}
          <div className="p-5 flex gap-3" style={S.footer}>
            <button onClick={onClose}
              className="flex-1 py-2.5 rounded-xl text-sm transition-all hover:bg-slate-50"
              style={{ border: '1px solid #e2e8f0', color: '#64748b', background: '#ffffff' }}>
              Cancel
            </button>
            <button onClick={handleSubmit}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#ffffff', border: 'none' }}>
              {task ? 'Save Changes' : 'Add Task ✨'}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
