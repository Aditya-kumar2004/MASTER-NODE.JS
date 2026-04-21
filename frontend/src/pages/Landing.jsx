import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { NodeLogo } from '../components/Navbar';
import ContactSection from '../components/ContactSection';
import { AuthContext } from '../context/AuthContext';
import { useContext } from 'react';

const features = [
  {
    icon: '📋',
    title: 'Syllabus Tracker',
    desc: 'Track all 58 topics across 6 units. Check off what you know, see exactly what remains.',
    color: '#6366f1',
  },
  {
    icon: '🎯',
    title: 'Interview Prep',
    desc: 'Eight curated topic cards covering the most asked Node.js, Express & DB questions.',
    color: '#ef4444',
  },
  {
    icon: '🧪',
    title: 'Practicals Guide',
    desc: 'Check off all 16 lab sessions with built-in tips for acing your practical exams.',
    color: '#10b981',
  },
];

const stats = [
  { value: '58', label: 'Topics Covered' },
  { value: '16', label: 'Practical Labs' },
  { value: '6',  label: 'Course Units' },
  { value: '8',  label: 'Interview Cards' },
];

const fadeUp = { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 } };

const Landing = () => {
  const { isAuthenticated } = useContext(AuthContext);
  const isLoggedIn = isAuthenticated?.();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero Section — Deep space with spotight and orbs */}
      <section className="relative flex-grow flex items-center justify-center overflow-hidden"
        style={{ minHeight: '100vh', padding: '6rem 1.5rem', background: 'var(--bg-base)' }}>
        
        {/* Spotight + dot grid */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(99,102,241,0.25), transparent)', pointerEvents: 'none' }} />
        <div className="absolute inset-0 dot-grid opacity-50" />
        
        {/* Floating Orbs */}
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />

        <div className="relative z-10 w-full max-w-5xl mx-auto text-center flex flex-col items-center gap-7">

          {/* Badge */}
          <motion.div {...fadeUp} transition={{ duration: 0.5 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 1rem', borderRadius: '999px', background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.4)', color: 'var(--accent-primary)', fontSize: '12px', fontWeight: 600, fontFamily: 'var(--font-display)', letterSpacing: '0.05em' }}
          >
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-green)', boxShadow: '0 0 8px rgba(16,185,129,0.8)', animation: 'pulse 2s infinite' }} />
            Advanced Web Development — INT222
          </motion.div>

          {/* Big heading */}
          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.05 }} className="flex flex-col items-center gap-1">
            <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', fontWeight: 300, color: 'white', letterSpacing: '0.05em', marginBottom: '-0.5rem' }}>
              Master
            </h2>
            <h1 style={{ fontSize: 'clamp(4rem, 10vw, 8rem)', fontWeight: 800, fontFamily: 'var(--font-display)', letterSpacing: '-0.03em', lineHeight: 1 }}>
              NODE<span style={{ color: 'var(--accent-primary)' }}>.</span>JS
            </h1>
            <p style={{ fontSize: '14px', letterSpacing: '0.3em', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', marginTop: '1rem' }}>
              Study Tracker
            </p>
          </motion.div>

          {/* Subtext */}
          <motion.p {...fadeUp} transition={{ duration: 0.5, delay: 0.2 }}
            style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '520px', lineHeight: 1.8, margin: '0 auto' }}
          >
            Track every topic, ace every interview question, and crush every practical — all from one slick dashboard.
          </motion.p>

          {/* CTA Group */}
          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.3 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', marginTop: '1.5rem' }}
          >
            {isLoggedIn ? (
              <Link to="/dashboard"><button className="btn-primary">Go to Dashboard →</button></Link>
            ) : (
              <>
                <Link to="/signup"><button className="btn-primary">🚀 Get Started Free</button></Link>
                <Link to="/signin"><button className="btn-ghost">Sign In →</button></Link>
              </>
            )}
            <a href="#contact"><button className="btn-ghost">
              <span style={{ color: 'var(--accent-amber)' }}>💡</span> Suggest Improvement
            </button></a>
          </motion.div>

          {/* Stats bottom row */}
          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 w-full"
            style={{ maxWidth: '900px' }}
          >
            {stats.map((s, i) => (
              <div key={i} className="card p-6 flex flex-col items-center justify-center">
                <div style={{ fontSize: '2.5rem', fontWeight: 700, fontFamily: 'var(--font-display)', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1.1 }}>
                  {s.value}
                </div>
                <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '6rem 1.5rem', background: 'var(--bg-surface)', borderTop: '1px solid var(--border-subtle)', position: 'relative' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 style={{ fontSize: '2rem', fontWeight: 600, fontFamily: 'var(--font-display)', marginBottom: '1rem' }}>
              Everything you need to <span className="gradient-text-indigo-teal">ace Node.js</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>Three powerful sections, one seamless tracker.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                className="card p-8" style={{ borderTop: `2px solid ${f.color}` }}
              >
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: `${f.color}26`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', marginBottom: '1.5rem' }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600, fontFamily: 'var(--font-display)', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
                  {f.title}
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Suggestion Form */}
      <ContactSection />

      {/* CTA Banner */}
      <section style={{ padding: '6rem 1.5rem', background: 'var(--bg-base)' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            style={{ padding: '4rem 2rem', borderRadius: '24px', background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.15))', border: '1px solid rgba(99,102,241,0.2)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}
          >
            {/* Top inner glow */}
            <div style={{ position: 'absolute', inset: 0, height: '100px', background: 'linear-gradient(to bottom, rgba(99,102,241,0.1), transparent)', pointerEvents: 'none' }} />
            
            <div className="relative z-10 flex flex-col items-center">
              <NodeLogo size={48} />
              <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, fontFamily: 'var(--font-display)', margin: '1.5rem 0 1rem' }}>
                Ready to become <span className="gradient-text-green">placement ready?</span>
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '2.5rem', maxWidth: '400px' }}>
                Join students already tracking their Node.js progress. It's completely free.
              </p>
              {isLoggedIn ? (
                <Link to="/dashboard">
                  <button className="btn-primary" style={{ padding: '16px 40px', fontSize: '1.1rem' }}>Go to Dashboard →</button>
                </Link>
              ) : (
                <Link to="/signup">
                  <button className="btn-primary" style={{ padding: '16px 40px', fontSize: '1.1rem' }}>Create Free Account →</button>
                </Link>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
