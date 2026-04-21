import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const ProgressBar = ({ topCount, topTotal, pracCount, pracTotal }) => {
  const [width, setWidth] = useState(0);

  const done = topCount + pracCount;
  const total = topTotal + pracTotal;
  const fraction = total > 0 ? done / total : 0;
  const percent = Math.round(fraction * 100);

  // Animate width on mount and on change
  useEffect(() => {
    const t = setTimeout(() => setWidth(percent), 100);
    return () => clearTimeout(t);
  }, [percent]);

  return (
    <div className="card" style={{ padding: '24px', marginBottom: '24px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, fontFamily: 'var(--font-display)' }}>
          Overall Progress
        </h2>
        <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>
          {done} / {total} Items
        </span>
      </div>

      {/* Progress track */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '2rem' }}>
        <div style={{ flexGrow: 1, height: '10px', borderRadius: '99px', background: 'rgba(255,255,255,0.06)', position: 'relative', overflow: 'hidden' }}>
          <div
            style={{
              height: '100%',
              width: `${width}%`,
              background: 'linear-gradient(90deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)',
              boxShadow: '0 0 12px rgba(99,102,241,0.6), 0 0 4px rgba(6,182,212,0.4)',
              borderRadius: '99px',
              transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
          />
        </div>

        {/* Circular badge */}
        <div style={{
          width: '60px', height: '60px', borderRadius: '50%', flexShrink: 0,
          background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.15))',
          border: '1px solid rgba(99,102,241,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: percent === 100 ? '0 0 20px rgba(16,185,129,0.3)' : 'none'
        }}>
          {percent === 100 ? (
            <span style={{ fontSize: '1.5rem' }}>🏆</span>
          ) : (
            <span className="gradient-text" style={{ fontSize: '1.2rem', fontWeight: 800, fontFamily: 'var(--font-display)' }}>
              {percent}%
            </span>
          )}
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Total', value: total, color: 'var(--text-primary)' },
          { label: 'Completed', value: done, color: 'var(--accent-primary)' },
          { label: 'Remaining', value: total - done, color: 'var(--accent-amber)' },
          { label: 'Status', value: percent === 100 ? 'Ready' : 'Learning', color: percent === 100 ? 'var(--accent-green)' : 'var(--text-secondary)' },
        ].map((s, i) => (
          <div key={i} style={{ padding: '12px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: '12px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: s.color, lineHeight: 1.2 }}>
              {s.value}
            </div>
            <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, color: 'var(--text-tertiary)', marginTop: '4px' }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default ProgressBar;
