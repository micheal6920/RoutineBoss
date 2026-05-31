import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';

export default function XPBar({ compact = false }) {
  const { xpData } = useApp();
  const maxXP = xpData.level * 500;
  const progress = (xpData.xp / maxXP) * 100;

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-xs font-mono font-semibold" style={{ color: '#6366f1' }}>Lv.{xpData.level}</span>
        <div className="w-24 h-1.5 rounded-full overflow-hidden" style={{ background: '#e2e8f0' }}>
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, #6366f1, #8b5cf6)' }}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
        <span className="text-xs font-mono" style={{ color: '#94a3b8' }}>{xpData.xp}/{maxXP}</span>
      </div>
    );
  }

  return (
    <div className="rounded-2xl p-4" style={{ background: '#ffffff', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
            style={{ background: 'linear-gradient(135deg, #eef2ff, #ede9fe)' }}>
            ⚡
          </div>
          <div>
            <p className="font-display font-bold text-sm" style={{ color: '#0f172a' }}>Level {xpData.level}</p>
            <p className="text-xs" style={{ color: '#94a3b8' }}>{xpData.totalXp} total XP earned</p>
          </div>
        </div>
        <span className="font-mono text-sm font-semibold" style={{ color: '#6366f1' }}>{xpData.xp} / {maxXP} XP</span>
      </div>
      <div className="w-full h-3 rounded-full overflow-hidden" style={{ background: '#f1f5f9' }}>
        <motion.div
          className="h-full rounded-full relative overflow-hidden"
          style={{ background: 'linear-gradient(90deg, #6366f1, #8b5cf6, #a78bfa)' }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        >
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)',
            animation: 'shimmer 2s linear infinite',
            backgroundSize: '200% 100%'
          }} />
        </motion.div>
      </div>
      <p className="text-xs mt-1.5" style={{ color: '#94a3b8' }}>{Math.round(progress)}% to Level {xpData.level + 1}</p>
    </div>
  );
}
