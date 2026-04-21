import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TopicRow from './TopicRow';

const UnitCard = ({ unit, checkedTopics, onToggleTopic, accentColor = '#6366f1' }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Count progress for just this unit
  const total = unit.topics.length;
  const doneCount = unit.topics.filter(t => checkedTopics.includes(t.id)).length;
  const fraction = doneCount / total;
  const percent = Math.round(fraction * 100);
  const isComplete = percent === 100;

  // Badge dynamic style based on completion
  const badgeStyle = isComplete
    ? { background: 'rgba(16,185,129,0.15)', color: '#10b981', border: '1px solid rgba(16,185,129,0.3)', boxShadow: '0 0 10px rgba(16,185,129,0.15)' }
    : percent > 0
    ? { background: 'rgba(99,102,241,0.1)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.25)' }
    : { background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)', border: '1px solid transparent' };

  return (
    <div
      style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-subtle)',
        borderLeft: `3px solid ${accentColor}`,
        borderRadius: '16px',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
      }}
    >
      {/* Header — Clickable */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%', padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: isOpen ? 'rgba(255,255,255,0.02)' : 'transparent',
          border: 'none', cursor: 'pointer', outline: 'none', textAlign: 'left',
          transition: 'background 0.2s',
        }}
        onMouseEnter={(e) => { if (!isOpen) e.currentTarget.style.background = 'var(--bg-hover)' }}
        onMouseLeave={(e) => { if (!isOpen) e.currentTarget.style.background = 'transparent' }}
      >
        <div style={{ flexGrow: 1, paddingRight: '20px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, fontFamily: 'var(--font-display)', color: 'var(--text-primary)', marginBottom: '8px' }}>
            {unit.title}
          </h3>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '80px', height: '4px', background: 'rgba(255,255,255,0.06)', borderRadius: '99px', overflow: 'hidden' }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${percent}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                style={{ height: '100%', background: accentColor, borderRadius: '99px' }}
              />
            </div>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-tertiary)' }}>
              {doneCount}/{total}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexShrink: 0 }}>
          {/* Badge */}
          <span style={{ padding: '4px 10px', borderRadius: '999px', fontSize: '12px', fontWeight: 700, fontFamily: 'var(--font-mono)', transition: 'all 0.3s', ...badgeStyle }}>
            {percent}%
          </span>

          {/* Chevron */}
          <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
            <svg style={{ width: '20px', height: '20px', color: 'var(--text-tertiary)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </div>
      </button>

      {/* Accordion Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            <div style={{ borderTop: '1px solid var(--border-subtle)', padding: '8px 0', background: 'var(--bg-elevated)' }}>
              {unit.topics.map((t) => (
                <TopicRow key={t.id} topic={t} isChecked={checkedTopics.includes(t.id)} onToggle={() => onToggleTopic(t.id)} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UnitCard;
