import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import {
  RiDashboardLine, RiTaskLine, RiFireLine, RiTimerLine,
  RiBookOpenLine, RiSettings3Line, RiEmotionLine, RiMedalLine,
  RiCloseLine, RiMenuLine, RiMoonLine, RiSunLine
} from 'react-icons/ri';
import { useState } from 'react';

const NAV_ITEMS = [
  { id: 'dashboard',    label: 'Dashboard',    icon: RiDashboardLine },
  { id: 'tasks',        label: 'Tasks',         icon: RiTaskLine },
  { id: 'habits',       label: 'Habits',        icon: RiFireLine },
  { id: 'pomodoro',     label: 'Pomodoro',      icon: RiTimerLine },
  { id: 'journal',      label: 'Journal',       icon: RiBookOpenLine },
  { id: 'mood',         label: 'Mood',          icon: RiEmotionLine },
  { id: 'achievements', label: 'Achievements',  icon: RiMedalLine },
  { id: 'settings',     label: 'Settings',      icon: RiSettings3Line },
];

function getLevelEmoji(level) {
  if (level < 3)  return '🥚';
  if (level < 5)  return '🐣';
  if (level < 8)  return '🐤';
  if (level < 12) return '🦅';
  if (level < 20) return '🔥';
  return '👑';
}

export default function Sidebar() {
  const { activeTab: activePage, setActiveTab: setActivePage, settings, toggleTheme, theme, xpData: xp } = useApp();
  const [collapsed, setCollapsed] = useState(false);
  const xpPercent = xp ? Math.round((xp.xp / (xp.level * 500)) * 100) : 0;

  return (
    <>
      {/* ── Desktop Sidebar ─────────────────────────────────────────── */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 72 : 224 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="hidden lg:flex flex-col h-screen sticky top-0 z-40 overflow-hidden"
        style={{ background: '#ffffff', borderRight: '1px solid #e2e8f0', boxShadow: '2px 0 8px rgba(0,0,0,0.04)' }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 p-4" style={{ borderBottom: '1px solid #f1f5f9' }}>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
          >
            👔
          </motion.div>
          {!collapsed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="overflow-hidden">
              <div className="font-display font-semibold text-xs leading-tight" style={{ color: '#94a3b8' }}>Routine</div>
              <div className="font-display font-bold text-lg leading-tight gradient-text">{settings.userName || 'Michael'}</div>
            </motion.div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="ml-auto transition-colors flex-shrink-0 rounded-lg p-1 hover:bg-slate-100"
            style={{ color: '#94a3b8' }}
          >
            {collapsed ? <RiMenuLine size={16} /> : <RiCloseLine size={16} />}
          </button>
        </div>

        {/* User XP Badge */}
        {!collapsed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4" style={{ borderBottom: '1px solid #f1f5f9' }}>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                style={{ background: 'linear-gradient(135deg, #eef2ff, #ede9fe)' }}>
                {getLevelEmoji(xp?.level || 1)}
              </div>
              <div>
                <div className="text-xs font-semibold" style={{ color: '#0f172a' }}>{settings.userName || 'Michael'}</div>
                <div className="text-xs" style={{ color: '#94a3b8' }}>Level {xp?.level || 1}</div>
              </div>
              <div className="ml-auto text-xs font-mono font-semibold" style={{ color: '#6366f1' }}>{xp?.xp || 0} XP</div>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: '#f1f5f9' }}>
              <motion.div
                className="h-full xp-bar rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${xpPercent}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>
            <div className="text-xs mt-1" style={{ color: '#cbd5e1' }}>{xpPercent}% to Level {(xp?.level || 1) + 1}</div>
          </motion.div>
        )}

        {/* Nav Items */}
        <nav className="flex-1 p-2 space-y-0.5 overflow-y-auto">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activePage === id;
            return (
              <motion.button
                key={id}
                onClick={() => setActivePage(id)}
                whileHover={{ x: active ? 0 : 3 }}
                whileTap={{ scale: 0.97 }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-left"
                style={active ? {
                  background: 'linear-gradient(135deg, #eef2ff, #ede9fe)',
                  color: '#6366f1',
                  fontWeight: 600,
                } : {
                  color: '#64748b',
                }}
                onMouseEnter={e => { if (!active) { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.color = '#0f172a'; }}}
                onMouseLeave={e => { if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#64748b'; }}}
              >
                <Icon size={18} className="flex-shrink-0" />
                {!collapsed && (
                  <span className="text-sm font-medium truncate">{label}</span>
                )}
                {active && !collapsed && (
                  <motion.div
                    layoutId="active-pill"
                    className="ml-auto w-1.5 h-1.5 rounded-full"
                    style={{ background: '#6366f1' }}
                  />
                )}
              </motion.button>
            );
          })}
        </nav>

        {/* Theme Toggle */}
        <div className="p-3" style={{ borderTop: '1px solid #f1f5f9' }}>
          <button
            onClick={toggleTheme}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all"
            style={{ color: '#64748b' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.color = '#0f172a'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#64748b'; }}
          >
            {theme === 'dark' ? <RiSunLine size={18} /> : <RiMoonLine size={18} />}
            {!collapsed && <span className="text-sm">Dark Mode</span>}
          </button>
        </div>
      </motion.aside>

      {/* ── Mobile Bottom Nav ────────────────────────────────────────── */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 px-2 py-2"
        style={{ background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(20px)', borderTop: '1px solid #e2e8f0', boxShadow: '0 -4px 16px rgba(0,0,0,0.06)' }}>
        <div className="flex justify-around">
          {NAV_ITEMS.slice(0, 5).map(({ id, label, icon: Icon }) => {
            const active = activePage === id;
            return (
              <button
                key={id}
                onClick={() => setActivePage(id)}
                className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all"
                style={{ color: active ? '#6366f1' : '#94a3b8' }}
              >
                <Icon size={20} />
                <span className="text-[10px] font-medium">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
