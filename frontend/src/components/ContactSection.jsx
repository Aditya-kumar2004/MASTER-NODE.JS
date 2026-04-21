import React, { useState, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import Toast from './Toast';

const CATEGORIES = [
  { id: 'bug',     icon: '🐛', label: 'Report a Bug',     desc: 'Something isn\'t working right' },
  { id: 'feature', icon: '✨', label: 'Feature Request', desc: 'I have a cool idea for the app' },
  { id: 'content', icon: '📚', label: 'Content Update',  desc: 'Missing syllabus topics or typos' },
];

const ContactSection = () => {
  const { user, isAuthenticated } = useContext(AuthContext);
  const isLoggedIn = isAuthenticated?.();
  
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    setLoading(true);
    try {
      await api.post('/suggestions', { category, message });
      setToast({ message: 'Suggestion sent successfully! We\'ll look into it.', type: 'success' });
      setMessage('');
    } catch (error) {
      setToast({ message: 'Failed to send suggestion', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" style={{ padding: '6rem 1.5rem', background: 'var(--bg-elevated)', position: 'relative' }}>
      {toast?.type === 'error' && <Toast message={toast.message} type="error" onClose={() => setToast(null)} />}
      
      {/* Success Modal Popover */}
      <AnimatePresence>
        {toast?.type === 'success' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem'
            }}
            onClick={() => setToast(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="card"
              style={{ padding: '3rem 2rem', textAlign: 'center', maxWidth: '400px', width: '100%', background: 'var(--bg-elevated)', border: '1px solid rgba(16,185,129,0.3)', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}
            >
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(16,185,129,0.1)', border: '2px solid rgba(16,185,129,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981', margin: '0 auto 1.5rem', boxShadow: '0 0 20px rgba(16,185,129,0.2)' }}>
                <svg style={{ width: '40px', height: '40px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>
                Awesome! 🎉
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.6 }}>
                {toast.message} An email confirmation has been sent to you.
              </p>
              <button onClick={() => setToast(null)} className="btn-primary w-full" style={{ padding: '14px 0', background: 'linear-gradient(135deg, #10b981, #059669)', boxShadow: '0 4px 14px rgba(16,185,129,0.4)' }}>
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 700, fontFamily: 'var(--font-display)', marginBottom: '1rem' }}>
            Got a suggestion? <span className="gradient-text-green">We're listening.</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            Help us improve the tracker for future placements. Request features, report bugs, or suggest syllabus updates.
          </p>
        </div>

        {!isLoggedIn ? (
          /* Lock Screen for Guests */
          <motion.div initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            className="card" style={{ padding: '4rem 2rem', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto 1.5rem' }}>
              🔒
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 600, fontFamily: 'var(--font-display)', marginBottom: '0.75rem' }}>
              Sign in to suggest improvements
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              We've restricted suggestions to verified students to prevent spam and ensure high-quality feedback.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <Link to="/signin"><button className="btn-primary">Sign In →</button></Link>
            </div>
          </motion.div>
        ) : (
          /* Feedback Form for Users */
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="grid lg:grid-cols-5 gap-8"
          >
            {/* Left side — Categories */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* User badge */}
              <div style={{ padding: '16px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #10b981, #059669)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700 }}>
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>{user?.name}</span>
                    <span style={{ fontSize: '10px', background: 'rgba(16,185,129,0.15)', color: '#10b981', padding: '2px 6px', borderRadius: '99px', fontWeight: 700, textTransform: 'uppercase' }}>Verified</span>
                  </div>
                  <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>{user?.email}</span>
                </div>
              </div>

              {/* Selector */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {CATEGORIES.map(cat => (
                  <button key={cat.id} onClick={() => setCategory(cat.id)}
                    style={{
                      display: 'flex', alignItems: 'flex-start', gap: '16px', padding: '16px', width: '100%', textAlign: 'left',
                      background: category === cat.id ? 'rgba(99,102,241,0.08)' : 'var(--bg-surface)',
                      border: '1px solid',
                      borderColor: category === cat.id ? 'var(--accent-primary)' : 'var(--border-subtle)',
                      borderLeft: category === cat.id ? '3px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                      borderRadius: '12px', cursor: 'pointer', transition: 'all 0.2s ease', outline: 'none'
                    }}
                  >
                    <span style={{ fontSize: '1.5rem' }}>{cat.icon}</span>
                    <div>
                      <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '2px' }}>{cat.label}</h4>
                      <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{cat.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Right side — Form */}
            <div className="lg:col-span-3 card" style={{ padding: '2rem' }}>
              <form onSubmit={handleSubmit} style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <label style={{ display: 'block', marginBottom: '16px' }}>
                  <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)' }}>Your Feedback</span>
                  <textarea
                    required
                    maxLength={500}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what's on your mind... (e.g. Can you add a dark mode toggle?)"
                    className="input-field"
                    style={{ width: '100%', minHeight: '180px', marginTop: '8px', resize: 'vertical', fontFamily: 'var(--font-body)' }}
                  />
                  <div style={{ textAlign: 'right', fontSize: '11px', color: 'var(--text-tertiary)', marginTop: '8px', fontWeight: 500 }}>
                    {message.length} / 500 characters
                  </div>
                </label>

                <div style={{ marginTop: 'auto', paddingTop: '16px' }}>
                  <button type="submit" disabled={loading} className="btn-primary w-full" style={{ padding: '16px 0' }}>
                    {loading ? 'Sending...' : 'Send Feedback 🚀'}
                  </button>
                </div>
              </form>
            </div>

          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ContactSection;
