import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TabBar from '../components/TabBar';
import ProgressBar from '../components/ProgressBar';
import UnitCard from '../components/UnitCard';
import Toast from '../components/Toast';
import api from '../api/axios';
import { motion, AnimatePresence } from 'framer-motion';
import { SYLLABUS, PRACTICALS, INTERVIEW_CARDS } from '../data';
import confetti from 'canvas-confetti';

const badgePillColors = {
  'MUST KNOW': 'tag tag-interview',
  PLACEMENT:   'tag tag-placement',
  BONUS:       'tag tag-bonus',
};

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('Syllabus Tracker');
  const [checkedTopics, setCheckedTopics] = useState([]);
  const [checkedPracticals, setCheckedPracticals] = useState([]);
  const [lastSaved, setLastSaved] = useState(null);
  const [toast, setToast] = useState(null);

  const totalTopics = SYLLABUS.reduce((a, u) => a + u.topics.length, 0);
  const totalPracticals = PRACTICALS.length;

  useEffect(() => { fetchProgress(); }, []);

  useEffect(() => {
    if (checkedTopics.length === totalTopics && checkedPracticals.length === totalPracticals && totalTopics > 0) {
      fireConfetti();
      setToast({ message: '🎉 100% COMPLETE! You are placement ready! 🎉', type: 'success' });
    }
  }, [checkedTopics, checkedPracticals, totalTopics, totalPracticals]);

  const fireConfetti = () => {
    const d = 3 * 1000;
    const end = Date.now() + d;
    (function frame() {
      confetti({
        particleCount: 5, angle: 60, spread: 55, origin: { x: 0, y: 0.8 },
        colors: ['#6366f1', '#8b5cf6', '#10b981', '#06b6d4', '#f59e0b'],
        zIndex: 9999
      });
      confetti({
        particleCount: 5, angle: 120, spread: 55, origin: { x: 1, y: 0.8 },
        colors: ['#6366f1', '#8b5cf6', '#10b981', '#06b6d4', '#f59e0b'],
        zIndex: 9999
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    }());
  };

  const fetchProgress = async () => {
    try {
      const res = await api.get('/progress');
      setCheckedTopics(res.data.checkedTopics || []);
      setCheckedPracticals(res.data.checkedPracticals || []);
      if (res.data.updatedAt) setLastSaved(new Date(res.data.updatedAt));
    } catch { setToast({ message: 'Error fetching progress', type: 'error' }); }
  };

  const saveProgress = async (topics, pracs) => {
    try {
      const res = await api.post('/progress', { checkedTopics: topics, checkedPracticals: pracs });
      setLastSaved(new Date(res.data.updatedAt));
    } catch { setToast({ message: 'Error saving progress', type: 'error' }); }
  };

  const handleToggleTopic = (id) => {
    const next = checkedTopics.includes(id) ? checkedTopics.filter(t => t !== id) : [...checkedTopics, id];
    setCheckedTopics(next); saveProgress(next, checkedPracticals);
  };

  const handleTogglePractical = (id) => {
    const next = checkedPracticals.includes(id) ? checkedPracticals.filter(p => p !== id) : [...checkedPracticals, id];
    setCheckedPracticals(next); saveProgress(checkedTopics, next);
  };

  const timeSince = (date) => {
    const m = Math.floor(Math.floor((new Date() - date) / 1000) / 60);
    return m < 1 ? 'Just now' : `${m} min${m !== 1 ? 's' : ''} ago`;
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
      <Navbar />

      <main className="flex-grow w-full mx-auto" style={{ maxWidth: '1100px', padding: '2.5rem 1.5rem 5rem' }}>

        {/* Page header */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'var(--font-display)', marginBottom: '4px' }}>
              Study Dashboard
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>INT222 — Advanced Web Development</p>
          </div>
          {lastSaved && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontWeight: 600, color: 'var(--text-tertiary)', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', padding: '6px 14px', borderRadius: '999px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-green)', animation: 'pulse 2s infinite' }} />
              Auto-saved · {timeSince(lastSaved)}
            </div>
          )}
        </div>

        <ProgressBar
          topCount={checkedTopics.length} topTotal={totalTopics}
          pracCount={checkedPracticals.length} pracTotal={totalPracticals}
        />

        <TabBar activeTab={activeTab} setActiveTab={setActiveTab} />

        <div style={{ paddingBottom: '3rem' }}>
          <AnimatePresence mode="wait">
            <motion.div key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              {/* ── Syllabus Tracker ── */}
              {activeTab === 'Syllabus Tracker' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {SYLLABUS.map((unit, i) => (
                    <UnitCard key={unit.id} unit={unit}
                      checkedTopics={checkedTopics} onToggleTopic={handleToggleTopic}
                      accentColor={['#3b82f6','#10b981','#ef4444','#8b5cf6','#14b8a6','#f59e0b'][i % 6]}
                    />
                  ))}
                </div>
              )}

              {/* ── Interview Prep ── */}
              {activeTab === 'Interview Prep' && (
                <div className="grid md:grid-cols-2 gap-4">
                  {INTERVIEW_CARDS.map((card, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                      className="card" style={{ padding: '1.5rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: 600, fontFamily: 'var(--font-display)', paddingRight: '1rem', lineHeight: 1.4 }}>
                          {card.title}
                        </h4>
                        <span className={badgePillColors[card.badge.toUpperCase()] || badgePillColors.BONUS}>
                          {card.badge}
                        </span>
                      </div>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {card.points.map((pt, j) => (
                          <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.8, transition: 'color 0.2s' }}
                              onMouseOver={e => e.currentTarget.style.color='var(--text-primary)'} onMouseOut={e => e.currentTarget.style.color='var(--text-secondary)'}>
                            <span style={{ color: 'var(--accent-primary)', flexShrink: 0, marginTop: '2px', fontWeight: 800 }}>›</span>
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* ── Practicals ── */}
              {activeTab === 'Practicals' && (
                <div className="space-y-6">
                  {/* Checklist card */}
                  <div className="card">
                    <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <h4 style={{ fontSize: '1.25rem', fontWeight: 600, fontFamily: 'var(--font-display)' }}>
                        Lab Evaluation Checklist
                      </h4>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '4px' }}>
                        {checkedPracticals.length} / {totalPracticals} labs completed
                      </p>
                    </div>
                    <div>
                      {PRACTICALS.map((prac, idx) => {
                        const isChecked = checkedPracticals.includes(prac.id);
                        return (
                          <label key={prac.id}
                            style={{ display: 'flex', alignItems: 'flex-start', padding: '14px 24px', cursor: 'pointer', borderBottom: idx !== PRACTICALS.length-1 ? '1px solid rgba(255,255,255,0.04)' : 'none', background: isChecked ? 'rgba(99,102,241,0.02)' : 'transparent', transition: 'background 0.2s' }}
                            onMouseOver={e => { if(!isChecked) e.currentTarget.style.background='rgba(255,255,255,0.02)' }}
                            onMouseOut={e => { if(!isChecked) e.currentTarget.style.background='transparent' }}
                          >
                            <input type="checkbox" checked={isChecked} onChange={() => handleTogglePractical(prac.id)} className="checkbox" style={{ marginTop: '2px', marginRight: '16px' }} />
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', flexGrow: 1 }}>
                              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '22px', height: '22px', borderRadius: '50%', fontSize: '11px', fontWeight: 600, flexShrink: 0, background: isChecked ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.05)', color: isChecked ? 'var(--accent-green)' : 'var(--text-secondary)', transition: 'all 0.2s' }}>
                                {idx + 1}
                              </span>
                              <span style={{ fontSize: '14px', lineHeight: 1.6, color: isChecked ? 'var(--text-tertiary)' : 'var(--text-primary)', textDecoration: isChecked ? 'line-through' : 'none', transition: 'all 0.2s' }}>
                                {prac.text}
                              </span>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Tips card */}
                  <div style={{ background: 'rgba(245,158,11,0.05)', border: '1px solid rgba(245,158,11,0.15)', borderLeft: '3px solid var(--accent-amber)', borderRadius: '12px', padding: '1.5rem' }}>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 600, fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
                      <span style={{ fontSize: '1.25rem' }}>💡</span> Tips for Practical Exams
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {[
                        'Always start with npm init -y then install only what you need',
                        'Use nodemon during development — saves a lot of time',
                        'Keep .env for PORT and DB_URI — never hardcode',
                        'Structure: routes/, controllers/, models/ for clean code',
                        'Test every route in Postman before submitting',
                        'Add error-handling middleware at the very bottom',
                      ].map((tip, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                          <span style={{ color: 'var(--accent-amber)', fontWeight: 800, marginTop: '1px' }}>›</span>
                          {tip}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
