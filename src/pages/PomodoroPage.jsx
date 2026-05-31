import { motion } from 'framer-motion';
import { usePomodoro } from '../hooks';
import { RiPlayLine, RiPauseLine, RiRestartLine } from 'react-icons/ri';

const MODES = [
  { id: 'work',       label: 'Focus',      emoji: '🎯', color: '#6366f1', bg: '#eef2ff', duration: '25 min' },
  { id: 'shortBreak', label: 'Break',      emoji: '☕', color: '#10b981', bg: '#f0fdf4', duration: '5 min'  },
  { id: 'longBreak',  label: 'Long Break', emoji: '😴', color: '#8b5cf6', bg: '#faf5ff', duration: '15 min' },
];

const TIPS = [
  "🧠 Focus on one task at a time.",
  "📵 Put your phone face-down during focus sessions.",
  "💧 Stay hydrated between sessions!",
  "🎧 Instrumental music can boost focus.",
  "📝 Write down distractions instead of acting on them.",
  "🏃 Stretch during your breaks.",
  "😤 One pomodoro at a time. You've got this.",
];

export default function PomodoroPage() {
  const { mode, minutes, seconds, isRunning, sessions, progress, start, pause, reset, switchMode } = usePomodoro();
  const displayTime = `${minutes}:${seconds}`;
  const currentMode = MODES.find(m => m.id === mode) || MODES[0];
  const circumference = 2 * Math.PI * 90;
  const offset = circumference * (1 - progress);
  const tip = TIPS[sessions % TIPS.length];

  return (
    <div className="p-4 lg:p-6 pb-20 lg:pb-6 flex flex-col items-center space-y-5">

      {/* Header */}
      <div className="text-center w-full">
        <h1 className="font-display font-bold text-2xl lg:text-3xl" style={{ color: '#0f172a' }}>Pomodoro Timer 🍅</h1>
        <p className="text-sm mt-0.5" style={{ color: '#64748b' }}>Focus hard. Rest well. Repeat.</p>
      </div>

      {/* Mode Selector */}
      <div className="flex gap-2 rounded-2xl p-1.5" style={{ background: '#f1f5f9', border: '1px solid #e2e8f0' }}>
        {MODES.map(m => (
          <button
            key={m.id}
            onClick={() => switchMode(m.id)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all"
            style={mode === m.id
              ? { background: m.color, color: '#ffffff', boxShadow: `0 2px 8px ${m.color}40` }
              : { color: '#64748b' }}
          >
            <span>{m.emoji}</span>
            <span>{m.label}</span>
          </button>
        ))}
      </div>

      {/* Timer Ring */}
      <div className="relative w-60 h-60">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="90" fill="none" stroke="#f1f5f9" strokeWidth="10" />
          <motion.circle
            cx="100" cy="100" r="90"
            fill="none"
            stroke={currentMode.color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ filter: `drop-shadow(0 0 6px ${currentMode.color}60)` }}
            transition={{ duration: 0.5 }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            key={displayTime}
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            className="font-mono font-bold text-5xl"
            style={{ color: currentMode.color }}
          >
            {displayTime}
          </motion.div>
          <div className="text-sm mt-1 font-medium" style={{ color: '#475569' }}>
            {currentMode.emoji} {currentMode.label}
          </div>
          <div className="text-xs mt-0.5" style={{ color: '#94a3b8' }}>{currentMode.duration}</div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4">
        <button
          onClick={reset}
          className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all hover:bg-slate-100"
          style={{ background: '#f8fafc', border: '1px solid #e2e8f0', color: '#64748b' }}
        >
          <RiRestartLine size={20} />
        </button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={isRunning ? pause : start}
          className="w-16 h-16 rounded-2xl flex items-center justify-center font-semibold shadow-lg"
          style={{ background: `linear-gradient(135deg, ${currentMode.color}, ${currentMode.color}cc)`, color: '#ffffff' }}
        >
          {isRunning ? <RiPauseLine size={28} /> : <RiPlayLine size={28} />}
        </motion.button>

        <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
          style={{ background: '#f8fafc', border: '1px solid #e2e8f0' }}>
          <div className="text-center">
            <div className="font-mono font-bold text-sm" style={{ color: '#0f172a' }}>{sessions}</div>
            <div className="text-[10px]" style={{ color: '#94a3b8' }}>done</div>
          </div>
        </div>
      </div>

      {/* Session Dots */}
      <div className="flex items-center gap-2">
        {[0,1,2,3].map(i => (
          <div key={i} className="w-3 h-3 rounded-full transition-all"
            style={{
              background: i < (sessions % 4) ? '#6366f1' :
                (i === (sessions % 4) && isRunning && mode === 'work') ? '#a5b4fc' : '#e2e8f0'
            }}
          />
        ))}
        <span className="text-xs ml-1" style={{ color: '#94a3b8' }}>{Math.floor(sessions / 4)} long breaks taken</span>
      </div>

      {/* Tip Card */}
      <div className="rounded-2xl p-4 max-w-sm text-center w-full"
        style={{ background: currentMode.bg, border: `1px solid ${currentMode.color}20` }}>
        <p className="text-sm" style={{ color: '#475569' }}>{tip}</p>
      </div>

      {/* Technique Guide */}
      <div className="rounded-2xl p-4 w-full max-w-sm"
        style={{ background: '#ffffff', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <h3 className="text-xs font-bold mb-3 tracking-wide" style={{ color: '#94a3b8' }}>POMODORO TECHNIQUE</h3>
        <div className="space-y-2 text-xs">
          <div className="flex justify-between"><span style={{ color: '#475569' }}>🎯 Focus session</span><span style={{ color: '#6366f1', fontWeight: 600 }}>25 min</span></div>
          <div className="flex justify-between"><span style={{ color: '#475569' }}>☕ Short break</span><span style={{ color: '#10b981', fontWeight: 600 }}>5 min</span></div>
          <div className="flex justify-between"><span style={{ color: '#475569' }}>😴 Long break</span><span style={{ color: '#8b5cf6', fontWeight: 600 }}>15 min</span></div>
          <div className="flex justify-between"><span style={{ color: '#475569' }}>🔁 After 4 sessions</span><span style={{ color: '#f59e0b', fontWeight: 600 }}>→ Long break</span></div>
        </div>
      </div>
    </div>
  );
}
