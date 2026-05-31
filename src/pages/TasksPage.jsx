import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useToday } from '../hooks';
import { TIME_SECTIONS, CATEGORIES, getMotivationalMessage } from '../data/messages';
import TaskModal from '../components/modals/TaskModal';
import {
  RiAddLine, RiCheckLine, RiEditLine, RiDeleteBinLine,
  RiSearchLine, RiAlarmLine, RiRepeatLine
} from 'react-icons/ri';

export default function TasksPage() {
  const { tasks, completeTask, deleteTask, settings } = useApp();
  const { dateStr, dayName, dateFormatted, timeFormatted } = useToday();
  const [showModal, setShowModal]       = useState(false);
  const [editTask, setEditTask]         = useState(null);
  const [search, setSearch]             = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [funnyMsg, setFunnyMsg]         = useState(null);

  const todayTasks = useMemo(() => tasks.filter(t => {
    const matchDate = t.date === dateStr || t.repeat === 'daily' ||
      (t.repeat === 'weekly'  && new Date(t.date).getDay()  === new Date().getDay())  ||
      (t.repeat === 'monthly' && new Date(t.date).getDate() === new Date().getDate()) ||
      (t.repeat === 'custom'  && t.customDays?.includes(new Date().getDay()));
    const matchSearch = !search || t.title.toLowerCase().includes(search.toLowerCase());
    const matchCat    = filterCategory === 'all' || t.category === filterCategory;
    const matchPri    = filterPriority === 'all' || t.priority === filterPriority;
    return matchDate && matchSearch && matchCat && matchPri;
  }), [tasks, dateStr, search, filterCategory, filterPriority]);

  const groupedTasks = useMemo(() => {
    const groups = {};
    TIME_SECTIONS.forEach(s => { groups[s.id] = todayTasks.filter(t => t.section === s.id); });
    return groups;
  }, [todayTasks]);

  const handleUncompleted = (task) => {
    if (!task.completed) {
      const msg = getMotivationalMessage(task.category, settings.motivationMode || 'roast', task.title);
      setFunnyMsg({ text: msg, task: task.title });
      setTimeout(() => setFunnyMsg(null), 4000);
    }
  };

  const completedCount = todayTasks.filter(t => t.completed).length;
  const totalCount     = todayTasks.length;
  const progress       = totalCount ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="p-4 lg:p-6 pb-20 lg:pb-6 space-y-5">

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl lg:text-3xl" style={{ color: '#0f172a' }}>Today's Tasks</h1>
          <p className="text-sm mt-0.5" style={{ color: '#64748b' }}>{dayName}, {dateFormatted} · {timeFormatted}</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={() => { setEditTask(null); setShowModal(true); }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
          style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: '#ffffff' }}
        >
          <RiAddLine size={18} /> Add Task
        </motion.button>
      </div>

      {/* Progress Bar */}
      {totalCount > 0 && (
        <div className="rounded-2xl p-4" style={{ background: '#ffffff', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <div className="flex justify-between text-sm mb-2">
            <span style={{ color: '#475569', fontWeight: 500 }}>Today's Progress</span>
            <span className="font-mono font-semibold" style={{ color: '#6366f1' }}>{completedCount}/{totalCount} done</span>
          </div>
          <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: '#f1f5f9' }}>
            <motion.div className="progress-bar" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.8, ease: 'easeOut' }} />
          </div>
          <div className="flex justify-end mt-1">
            <span className="text-xs" style={{ color: '#94a3b8' }}>{progress}% complete</span>
          </div>
        </div>
      )}

      {/* Funny Motivation Popup */}
      <AnimatePresence>
        {funnyMsg && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="rounded-2xl p-4"
            style={{ background: '#fef2f2', border: '1px solid #fca5a5' }}
          >
            <p className="text-sm" style={{ color: '#991b1b' }}>😤 <strong>"{funnyMsg.task}"</strong> still pending...</p>
            <p className="text-sm mt-1 italic" style={{ color: '#b91c1c' }}>"{funnyMsg.text}"</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search + Filters */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2" size={16} style={{ color: '#94a3b8' }} />
          <input type="text" placeholder="Search tasks..." value={search}
            onChange={e => setSearch(e.target.value)}
            className="neon-input w-full rounded-xl pl-9 pr-3 py-2 text-sm" />
        </div>
        <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)} className="neon-input rounded-xl px-3 py-2 text-sm">
          <option value="all">All Categories</option>
          {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.emoji} {c.label}</option>)}
        </select>
        <select value={filterPriority} onChange={e => setFilterPriority(e.target.value)} className="neon-input rounded-xl px-3 py-2 text-sm">
          <option value="all">All Priority</option>
          <option value="high">🔴 High</option>
          <option value="medium">🟡 Medium</option>
          <option value="low">🟢 Low</option>
        </select>
      </div>

      {/* Task Sections */}
      {TIME_SECTIONS.map(section => {
        const sectionTasks = groupedTasks[section.id] || [];
        if (sectionTasks.length === 0 && !search) return null;
        return (
          <div key={section.id}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">{section.emoji}</span>
              <h2 className="font-display font-semibold text-sm" style={{ color: '#334155' }}>{section.label}</h2>
              <span className="text-xs" style={{ color: '#94a3b8' }}>{section.time}</span>
              <span className="ml-1 px-2 py-0.5 rounded-full text-xs font-semibold"
                style={{ background: section.color + '18', color: section.color }}>
                {sectionTasks.length}
              </span>
            </div>
            {sectionTasks.length === 0 ? (
              <div className="text-center py-5 text-sm rounded-2xl" style={{ color: '#cbd5e1', background: '#f8fafc', border: '1px solid #f1f5f9' }}>
                No tasks for this time ✨
              </div>
            ) : (
              <div className="space-y-2">
                {sectionTasks.map((task, i) => (
                  <TaskCard key={task.id} task={task} index={i}
                    onComplete={() => completeTask(task.id)}
                    onHover={() => handleUncompleted(task)}
                    onEdit={() => { setEditTask(task); setShowModal(true); }}
                    onDelete={() => deleteTask(task.id)}
                  />
                ))}
              </div>
            )}
          </div>
        );
      })}

      {/* Empty State */}
      {totalCount === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
          <div className="text-5xl mb-4">🎯</div>
          <p className="font-display text-lg font-semibold" style={{ color: '#334155' }}>No tasks yet, boss!</p>
          <p className="text-sm mt-1" style={{ color: '#94a3b8' }}>Add your first task to start crushing it.</p>
          <button onClick={() => { setEditTask(null); setShowModal(true); }}
            className="mt-4 px-5 py-2.5 rounded-xl text-sm font-semibold"
            style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: '#ffffff' }}>
            Add First Task ✨
          </button>
        </motion.div>
      )}

      {showModal && <TaskModal task={editTask} onClose={() => { setShowModal(false); setEditTask(null); }} />}
    </div>
  );
}

function TaskCard({ task, index, onComplete, onHover, onEdit, onDelete }) {
  const CATEGORY = CATEGORIES.find(c => c.id === task.category);
  const priorityColor = { high: '#ef4444', medium: '#f59e0b', low: '#10b981' }[task.priority] || '#e2e8f0';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}
      className="rounded-2xl p-4 transition-all"
      style={{
        background: '#ffffff', border: '1px solid #e2e8f0',
        borderLeft: `3px solid ${priorityColor}`,
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        opacity: task.completed ? 0.6 : 1,
      }}
      onMouseEnter={onHover}
      whileHover={{ y: -2, boxShadow: '0 6px 20px rgba(0,0,0,0.08)' }}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button onClick={onComplete}
          className="w-6 h-6 rounded-lg border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition-all"
          style={task.completed
            ? { background: '#10b981', borderColor: '#10b981' }
            : { borderColor: '#cbd5e1', background: '#ffffff' }}>
          {task.completed && <RiCheckLine size={14} style={{ color: '#ffffff' }} />}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span>{task.emoji}</span>
            <span className="font-medium text-sm" style={{
              color: task.completed ? '#94a3b8' : '#0f172a',
              textDecoration: task.completed ? 'line-through' : 'none'
            }}>{task.title}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 mt-1.5">
            {CATEGORY && (
              <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                style={{ background: CATEGORY.color + '18', color: CATEGORY.color }}>
                {CATEGORY.emoji} {CATEGORY.label}
              </span>
            )}
            {task.time && (
              <span className="text-xs flex items-center gap-1" style={{ color: '#94a3b8' }}>
                <RiAlarmLine size={11} /> {task.time}
              </span>
            )}
            {task.repeat && task.repeat !== 'none' && (
              <span className="text-xs flex items-center gap-1" style={{ color: '#8b5cf6' }}>
                <RiRepeatLine size={11} /> {task.repeat}
              </span>
            )}
          </div>
          {task.notes && <p className="text-xs mt-1 truncate" style={{ color: '#94a3b8' }}>{task.notes}</p>}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 flex-shrink-0">
          <button onClick={onEdit} className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:bg-indigo-50"
            style={{ color: '#94a3b8' }} onMouseEnter={e => e.currentTarget.style.color='#6366f1'} onMouseLeave={e => e.currentTarget.style.color='#94a3b8'}>
            <RiEditLine size={14} />
          </button>
          <button onClick={onDelete} className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:bg-red-50"
            style={{ color: '#94a3b8' }} onMouseEnter={e => e.currentTarget.style.color='#ef4444'} onMouseLeave={e => e.currentTarget.style.color='#94a3b8'}>
            <RiDeleteBinLine size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
