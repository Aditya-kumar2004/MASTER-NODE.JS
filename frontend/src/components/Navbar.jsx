import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

/* ── Node.js Hex Logo ── */
export const NodeLogo = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="20,2 37,11 37,29 20,38 3,29 3,11" fill="url(#nGrad)" />
    <polygon points="20,5 34,13 34,27 20,35 6,27 6,13" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.8"/>
    <text x="50%" y="56%" dominantBaseline="middle" textAnchor="middle"
      fontFamily="'Sora','Inter',sans-serif" fontSize="15" fontWeight="800" fill="white">N</text>
    <defs>
      <linearGradient id="nGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
        <stop offset="0%"   stopColor="#3ECF8E"/>
        <stop offset="50%"  stopColor="#539E43"/>
        <stop offset="100%" stopColor="#3c7a34"/>
      </linearGradient>
    </defs>
  </svg>
);

export const NodeWordmark = ({ iconSize = 34 }) => (
  <div className="flex items-center gap-2.5">
    <div className="relative flex-shrink-0">
      <NodeLogo size={iconSize} />
      <div className="absolute inset-0 rounded-full pointer-events-none"
        style={{ boxShadow: '0 0 14px 3px rgba(62,207,142,0.3)', borderRadius: '50%' }} />
    </div>
    <div className="flex flex-col leading-none select-none">
      <span style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: '1.1rem', letterSpacing: '0.04em', color: 'var(--text-primary)' }}>
        NODE<span style={{ color: '#3ECF8E' }}>.</span>JS
      </span>
      <span className="hidden sm:block" style={{ fontSize: '9px', letterSpacing: '0.2em', color: 'var(--text-tertiary)', textTransform: 'uppercase', marginTop: '2px' }}>
        Study Tracker
      </span>
    </div>
  </div>
);

/* ── Theme toggle ── */
const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  return (
    <button onClick={toggleTheme} aria-label="Toggle theme"
      className="relative flex items-center w-11 h-6 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-all duration-300"
      style={{
        background: isDark ? 'linear-gradient(135deg,#1e293b,#0f172a)' : 'linear-gradient(135deg,#fef9c3,#fde68a)',
        border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
      }}>
      <span className="absolute w-5 h-5 rounded-full flex items-center justify-center text-xs shadow-md transition-all duration-300"
        style={{
          left: isDark ? '2px' : 'calc(100% - 22px)',
          background: isDark ? 'linear-gradient(135deg,#6366f1,#8b5cf6)' : 'linear-gradient(135deg,#f59e0b,#fbbf24)',
          boxShadow: isDark ? '0 0 8px rgba(99,102,241,0.6)' : '0 0 8px rgba(251,191,36,0.7)',
        }}>
        {isDark
          ? <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/></svg>
          : <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd"/></svg>
        }
      </span>
    </button>
  );
};

/* ── Navbar ── */
const Navbar = () => {
  const auth = useContext(AuthContext);
  const isLoggedIn = auth?.isAuthenticated?.();

  return (
    <nav className="navbar">
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1.5rem', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/"><NodeWordmark iconSize={32} /></Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <ThemeToggle />

          {isLoggedIn ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '999px', padding: '5px 14px 5px 6px' }}>
                <div style={{ width: '26px', height: '26px', borderRadius: '50%', background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, color: 'white', flexShrink: 0 }}>
                  {auth.user?.name?.charAt(0).toUpperCase()}
                </div>
                <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-secondary)', whiteSpace: 'nowrap' }} className="hidden sm:block">
                  {auth.user?.name}
                </span>
              </div>
              <button onClick={auth.logout}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', borderRadius: '999px', border: '1px solid rgba(239,68,68,0.2)', background: 'rgba(239,68,68,0.08)', color: '#f87171', fontSize: '13px', fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s ease' }}
                onMouseEnter={e => { e.currentTarget.style.background='rgba(239,68,68,0.15)'; e.currentTarget.style.borderColor='rgba(239,68,68,0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.background='rgba(239,68,68,0.08)'; e.currentTarget.style.borderColor='rgba(239,68,68,0.2)'; }}>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1"/>
                </svg>
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/signin"><button className="btn-ghost" style={{ padding: '9px 18px', fontSize: '0.875rem' }}>Sign In</button></Link>
              <Link to="/signup"><button className="btn-primary" style={{ padding: '9px 20px', fontSize: '0.875rem' }}>Get Started →</button></Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
