import React, { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import Toast from '../components/Toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { NodeWordmark } from '../components/Navbar';

const strengthLabels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
const strengthColors = ['', 'linear-gradient(90deg, #ef4444, #f87171)', 'linear-gradient(90deg, #f59e0b, #fbbf24)', 'linear-gradient(90deg, #10b981, #34d399)', 'linear-gradient(135deg, #6366f1, #8b5cf6)'];

const SignUp = () => {
  const [name, setName]                     = useState('');
  const [email, setEmail]                   = useState('');
  const [password, setPassword]             = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass]             = useState(false);
  const [toast, setToast]                   = useState(null);
  const [loading, setLoading]               = useState(false);
  const { login }                           = useContext(AuthContext);
  const navigate                            = useNavigate();

  const getStrength = () => {
    let s = 0;
    if (password.length > 5) s++;
    if (/[A-Z]/.test(password)) s++;
    if (/[0-9]/.test(password)) s++;
    if (/[^A-Za-z0-9]/.test(password)) s++;
    return s;
  };
  const strength = getStrength();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword)
      return setToast({ message: 'Passwords do not match', type: 'error' });
    setLoading(true);
    try {
      const res = await api.post('/auth/signup', { name, email, password });
      login(res.data.user, res.data.token);
      navigate('/dashboard');
    } catch (err) {
      setToast({ message: err.response?.data?.message || 'Error creating account', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />

      <main className="relative flex-grow flex items-center justify-center py-20 px-6 overflow-hidden"
        style={{ minHeight: '100vh', background: 'var(--bg-base)' }}>
        
        {/* Spotlight + Dot grid */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 60% at 50% 0%, rgba(16,185,129,0.15), transparent)', pointerEvents: 'none' }} />
        <div className="absolute inset-0 dot-grid opacity-50" />

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="relative z-10 w-full max-w-md auth-card"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-6">
              <NodeWordmark iconSize={44} />
            </div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 700, fontFamily: 'var(--font-display)', marginBottom: '0.25rem' }}>
              Start your journey 🎓
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Create a free <span className="gradient-text-green font-semibold" style={{letterSpacing:'0.05em'}}>NODE.JS</span> account
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
                Full Name <span style={{color:'var(--accent-red)'}}>*</span>
              </label>
              <input type="text" required className="input-field" placeholder="e.g. Aditya Kumar"
                value={name} onChange={e => setName(e.target.value)} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
                Email Address <span style={{color:'var(--accent-red)'}}>*</span>
              </label>
              <input type="email" required className="input-field" placeholder="you@example.com"
                value={email} onChange={e => setEmail(e.target.value)} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
                Password <span style={{color:'var(--accent-red)'}}>*</span>
              </label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} required className="input-field pr-12" placeholder="Create a strong password"
                  value={password} onChange={e => setPassword(e.target.value)} />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)', background: 'none', border: 'none', cursor: 'pointer', outline: 'none', fontSize: '1.1rem' }}
                  onMouseEnter={e => e.currentTarget.style.color='var(--accent-primary)'} onMouseLeave={e => e.currentTarget.style.color='var(--text-tertiary)'}>
                  {showPass ? '🙈' : '👁️'}
                </button>
              </div>

              {/* Strength bar */}
              {password.length > 0 && (
                <div style={{ marginTop: '0.75rem' }}>
                  <div style={{ display: 'flex', gap: '6px', marginBottom: '4px' }}>
                    {[1, 2, 3, 4].map(n => (
                      <div key={n} style={{ height: '4px', flex: 1, borderRadius: '99px', background: strength >= n ? strengthColors[strength] : 'rgba(255,255,255,0.1)', transition: 'all 0.3s ease' }} />
                    ))}
                  </div>
                  <p style={{ fontSize: '0.75rem', fontWeight: 600, color: ['','var(--accent-red)','var(--accent-amber)','var(--accent-green)','var(--accent-primary)'][strength] }}>
                    {strengthLabels[strength]}
                  </p>
                </div>
              )}
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
                Confirm Password <span style={{color:'var(--accent-red)'}}>*</span>
              </label>
              <input type="password" required className="input-field" placeholder="Re-enter your password"
                value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
              {confirmPassword.length > 0 && password !== confirmPassword && (
                <p style={{ fontSize: '0.75rem', color: 'var(--accent-red)', marginTop: '4px' }}>Passwords do not match</p>
              )}
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full mt-2" style={{ padding: '14px 0', fontSize: '1rem', marginTop: '1.5rem' }}>
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                  Creating account...
                </span>
              ) : 'Create Account 🚀'}
            </button>
          </form>

          {/* Footer */}
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '2rem' }}>
            Already have an account?{' '}
            <Link to="/signin" className="gradient-text-green font-semibold" style={{ textDecoration: 'none' }} onMouseOver={e=>e.currentTarget.style.textDecoration='underline'} onMouseOut={e=>e.currentTarget.style.textDecoration='none'}>
              Sign In
            </Link>
          </p>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default SignUp;
