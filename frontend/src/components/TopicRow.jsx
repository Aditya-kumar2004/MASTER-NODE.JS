import React from 'react';
import { motion } from 'framer-motion';

const getTagStyle = (tag) => {
  switch (tag.toUpperCase()) {
    case 'INTERVIEW':
      return 'tag tag-interview';
    case 'PRACTICAL':
      return 'tag tag-practical';
    case 'PLACEMENT':
      return 'tag tag-placement';
    case 'BONUS':
      return 'tag tag-bonus';
    default:
      return 'tag tag-placement';
  }
};

const TopicRow = ({ topic, isChecked, onToggle }) => {
  return (
    <label
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '12px 24px',
        cursor: 'pointer',
        transition: 'background 0.2s',
      }}
      onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
      onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
    >
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <input
          type="checkbox"
          checked={isChecked}
          onChange={onToggle}
          className="checkbox"
        />
        {/* Checkbox ping animation on check */}
        {isChecked && (
          <motion.div
            initial={{ scale: 0.8, opacity: 1 }}
            animate={{ scale: 2, opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{
              position: 'absolute', inset: 0, borderRadius: '5px',
              border: '2px solid rgba(99,102,241,0.5)', pointerEvents: 'none'
            }}
          />
        )}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginLeft: '16px', flexGrow: 1 }}>
        <span
          style={{
            fontSize: '14px',
            color: isChecked ? 'var(--text-tertiary)' : 'var(--text-primary)',
            textDecoration: isChecked ? 'line-through' : 'none',
            transition: 'all 0.2s',
            fontWeight: 500,
          }}
        >
          {topic.name}
        </span>

        <div style={{ display: 'flex', gap: '6px' }}>
          {topic.tags?.map((tag, i) => (
            <span key={i} className={getTagStyle(tag)}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </label>
  );
};

export default TopicRow;
