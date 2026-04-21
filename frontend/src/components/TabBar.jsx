import React from 'react';
import { motion } from 'framer-motion';

const TabBar = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { name: 'Syllabus Tracker', icon: '📋' },
    { name: 'Interview Prep',   icon: '🎯' },
    { name: 'Practicals',       icon: '🧪' },
  ];

  return (
    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', padding: '0.5rem', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: '16px', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
      {tabs.map(tab => {
        const isActive = activeTab === tab.name;
        return (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            style={{
              flex: '1 1 auto', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px 20px', fontSize: '14px', fontWeight: 600, color: isActive ? 'white' : 'var(--text-secondary)', border: 'none', background: 'transparent', cursor: 'pointer', outline: 'none', whiteSpace: 'nowrap', transition: 'color 0.3s ease'
            }}
          >
            {isActive && (
              <motion.div
                layoutId="activeTabBadge"
                style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', borderRadius: '10px', boxShadow: '0 0 16px rgba(99,102,241,0.4)', zIndex: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            )}
            <span style={{ position: 'relative', zIndex: 1, fontSize: '16px' }}>{tab.icon}</span>
            <span style={{ position: 'relative', zIndex: 1, fontFamily: 'var(--font-display)', letterSpacing: '0.02em' }} className="hidden sm:block">
              {tab.name}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default TabBar;
