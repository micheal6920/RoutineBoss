import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { ACHIEVEMENTS } from '../data/motivationalMessages';
import { RiTrophyLine, RiLockLine } from 'react-icons/ri';

export default function AchievementsPage() {
  const { achievements, xpData } = useApp();
  const unlocked = achievements.length;
  const total = ACHIEVEMENTS.length;

  return (
    <div className="p-4 lg:p-6 pb-20 lg:pb-6 space-y-5">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display font-bold text-2xl lg:text-3xl" style={{ color: '#0f172a' }}>Achievements</h1>
        <p className="text-sm mt-0.5" style={{ color: '#64748b' }}>
          {unlocked}/{total} unlocked · Level {xpData.level} · {xpData.totalXp} total XP
        </p>
      </motion.div>

      {/* Overall Progress */}
      <div className="rounded-2xl p-4" style={{ background: '#ffffff', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <div className="flex justify-between text-sm mb-2">
          <span className="font-medium" style={{ color: '#475569' }}>Collection Progress</span>
          <span className="font-mono font-semibold" style={{ color: '#6366f1' }}>{Math.round((unlocked / total) * 100)}%</span>
        </div>
        <div className="w-full h-2.5 rounded-full overflow-hidden" style={{ background: '#f1f5f9' }}>
          <motion.div className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg,#6366f1,#8b5cf6)' }}
            initial={{ width: 0 }} animate={{ width: `${(unlocked / total) * 100}%` }}
            transition={{ duration: 1, ease: 'easeOut' }} />
        </div>
        <p className="text-xs mt-1.5" style={{ color: '#94a3b8' }}>{unlocked} of {total} badges earned</p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {ACHIEVEMENTS.map((ach, i) => {
          const isUnlocked = achievements.includes(ach.id);
          return (
            <motion.div key={ach.id}
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.04 }}
              className="rounded-2xl p-4 text-center transition-all"
              style={isUnlocked ? {
                background: 'linear-gradient(135deg,#eef2ff,#faf5ff)',
                border: '1px solid #c4b5fd',
                boxShadow: '0 4px 12px rgba(139,92,246,0.1)',
              } : {
                background: '#f8fafc',
                border: '1px solid #f1f5f9',
                opacity: 0.55,
              }}>
              <div className="relative inline-block">
                <span className={`text-3xl ${!isUnlocked ? 'grayscale' : ''}`}>{ach.emoji}</span>
                {!isUnlocked && (
                  <RiLockLine className="absolute -top-1 -right-1" size={12} style={{ color: '#cbd5e1' }} />
                )}
              </div>
              <p className="font-display font-semibold text-sm mt-2" style={{ color: isUnlocked ? '#0f172a' : '#94a3b8' }}>
                {ach.name}
              </p>
              <p className="text-xs mt-0.5" style={{ color: '#94a3b8' }}>{ach.desc}</p>
              <div className="mt-2 px-2 py-0.5 rounded-full text-xs inline-block font-semibold"
                style={isUnlocked
                  ? { background: '#fef3c7', color: '#d97706', border: '1px solid #fcd34d' }
                  : { background: '#f1f5f9', color: '#94a3b8' }}>
                +{ach.xp} XP
              </div>
            </motion.div>
          );
        })}
      </div>

      {unlocked === 0 && (
        <div className="text-center py-8">
          <RiTrophyLine size={40} style={{ color: '#e2e8f0', margin: '0 auto' }} />
          <p className="mt-3 text-sm" style={{ color: '#94a3b8' }}>Complete tasks and build habits to earn badges!</p>
        </div>
      )}
    </div>
  );
}
