import React from 'react';
import { Link } from 'react-router-dom';
import { NodeLogo, NodeWordmark } from './Navbar';

const Footer = () => {
  return (
    <footer style={{
      marginTop: 'auto',
      background: 'var(--bg-base)',
      borderTop: '1px solid rgba(255,255,255,0.05)',
      padding: '4rem 1.5rem 2rem'
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">

          {/* Brand */}
          <div>
            <div className="mb-4">
              <NodeWordmark iconSize={32} />
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7, maxWidth: '300px' }}>
              Your complete placement & interview prep companion for the Advanced Web Development course.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: 'var(--text-tertiary)', fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { to: '/', label: 'Home' },
                { to: '/signup', label: 'Get Started' },
                { to: '/signin', label: 'Sign In' },
                { to: '/dashboard', label: 'Dashboard' },
                { to: '/#contact', label: '💡 Suggest Improvement' },
              ].map(link => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'color 0.2s ease' }}
                    onMouseOver={e => e.currentTarget.style.color = 'var(--accent-primary)'}
                    onMouseOut={e => e.currentTarget.style.color = 'var(--text-secondary)'}
                  >
                    <span style={{ color: 'rgba(99,102,241,0.5)', fontSize: '12px' }}>›</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Course Info */}
          <div>
            <h4 style={{ color: 'var(--text-tertiary)', fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              Course Coverage
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span style={{ color: 'var(--accent-primary)' }}>📚</span> 6 Units · 58 Topics</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span style={{ color: 'var(--accent-teal)' }}>🧪</span> 16 Practical Labs</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span style={{ color: 'var(--accent-violet)' }}>🎯</span> 8 Interview Prep Cards</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span style={{ color: 'var(--accent-amber)' }}>🗄️</span> MongoDB + PostgreSQL</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span style={{ color: 'var(--accent-green)' }}>⚡</span> Express.js + Socket.IO</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <NodeLogo size={20} />
            <p style={{ color: 'var(--text-tertiary)', fontSize: '12px' }}>
              © 2026 NODE.JS Study Tracker · Built for Placement Success
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-green)', boxShadow: '0 0 8px rgba(16,185,129,0.5)', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }} />
            <span style={{ color: 'var(--text-tertiary)', fontSize: '12px' }}>All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
