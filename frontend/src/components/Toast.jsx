import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const icons = {
  success: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
    </svg>
  ),
  error: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
    </svg>
  ),
};

const borderColors = { success: '#10b981', error: '#ef4444', info: '#6366f1', warning: '#f59e0b' };
const iconColors   = { success: '#10b981', error: '#ef4444', info: '#818cf8', warning: '#fbbf24' };

const Toast = ({ message, type = 'info', onClose }) => {
  useEffect(() => {
    if (message) { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }
  }, [message, onClose]);

  const borderColor = borderColors[type] || borderColors.info;
  const iconColor   = iconColors[type]   || iconColors.info;

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, x: 60, scale: 0.9 }}
          animate={{ opacity: 1, x: 0,  scale: 1   }}
          exit={{   opacity: 0, x: 60, scale: 0.9  }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          style={{
            position: 'fixed', top: '16px', right: '16px', zIndex: 9999,
            width: '320px', maxWidth: 'calc(100vw - 32px)',
            background: 'rgba(13,17,23,0.95)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderLeft: `3px solid ${borderColor}`,
            borderRadius: '12px',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
            padding: '14px 16px',
            display: 'flex', alignItems: 'flex-start', gap: '10px',
          }}
        >
          {/* Icon */}
          <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: `${iconColor}18`, border: `1px solid ${iconColor}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: iconColor, flexShrink: 0 }}>
            {icons[type] || icons.info}
          </div>

          {/* Text */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: '13px', fontWeight: 600, color: '#f1f5f9', lineHeight: 1.4 }}>
              {type === 'error' ? 'Error' : type === 'success' ? 'Success' : 'Info'}
            </p>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: 1.4 }}>{message}</p>
          </div>

          {/* Close */}
          <button onClick={onClose} style={{ color: 'var(--text-tertiary)', fontSize: '16px', lineHeight: 1, cursor: 'pointer', background: 'none', border: 'none', padding: '0', flexShrink: 0 }}>×</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
