import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';

const typeConfig = {
  success:     { bg: '#f0fdf4', border: '#86efac', icon: '✅', color: '#16a34a' },
  error:       { bg: '#fef2f2', border: '#fca5a5', icon: '❌', color: '#dc2626' },
  info:        { bg: '#eff6ff', border: '#93c5fd', icon: 'ℹ️', color: '#2563eb' },
  xp:          { bg: '#fffbeb', border: '#fcd34d', icon: '⚡', color: '#d97706' },
  achievement: { bg: '#faf5ff', border: '#c4b5fd', icon: '🏆', color: '#7c3aed' },
};

export default function Notification() {
  const { notification } = useApp();
  const config = typeConfig[notification?.type] || typeConfig.success;

  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          key={notification.id}
          initial={{ opacity: 0, x: 100, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="fixed top-4 right-4 z-50 px-4 py-3 rounded-xl max-w-xs"
          style={{
            background: config.bg,
            border: `1px solid ${config.border}`,
            boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
          }}
        >
          <p className="font-medium text-sm" style={{ color: config.color }}>
            {config.icon} {notification.msg}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
