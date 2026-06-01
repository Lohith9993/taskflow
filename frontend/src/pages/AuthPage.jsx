import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

export default function AuthPage() {
  const { login, register, loading, error, clearError } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handle = (k) => (e) => {
    clearError();
    setForm(p => ({ ...p, [k]: e.target.value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (mode === 'login') {
      await login(form.email, form.password);
    } else {
      await register(form.name, form.email, form.password);
    }
  };

  const switchMode = () => {
    clearError();
    setForm({ name: '', email: '', password: '' });
    setMode(m => m === 'login' ? 'register' : 'login');
  };

  return (
    <div className="auth-wrap">
      <div className="auth-bg">
        <div className="auth-orb auth-orb1" />
        <div className="auth-orb auth-orb2" />
      </div>
      <div className="auth-card fade-in">
        <div className="auth-logo">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="var(--accent)" />
            <path d="M8 12h10M8 16h6M8 20h8" stroke="white" strokeWidth="2" strokeLinecap="round" />
            <circle cx="22" cy="20" r="4" fill="white" fillOpacity="0.3" stroke="white" strokeWidth="1.5" />
            <path d="M20.5 20l1 1 2-2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="auth-brand">TaskFlow</span>
        </div>

        <h1 className="auth-title">
          {mode === 'login' ? 'Welcome back' : 'Get started'}
        </h1>
        <p className="auth-sub">
          {mode === 'login' ? 'Sign in to your workspace' : 'Create your free account'}
        </p>

        {error && <div className="error-box">{error}</div>}

        <form onSubmit={submit}>
          {mode === 'register' && (
            <div className="form-group">
              <label className="label">Full Name</label>
              <input className="input" placeholder="John Doe" value={form.name} onChange={handle('name')} required />
            </div>
          )}
          <div className="form-group">
            <label className="label">Email</label>
            <input className="input" type="email" placeholder="you@example.com" value={form.email} onChange={handle('email')} required />
          </div>
          <div className="form-group">
            <label className="label">Password</label>
            <input className="input" type="password" placeholder={mode === 'register' ? 'Min 6 characters' : '••••••••'} value={form.password} onChange={handle('password')} required minLength={mode === 'register' ? 6 : 1} />
          </div>

          <button className="btn btn-primary auth-submit" type="submit" disabled={loading}>
            {loading ? <span className="spinner" /> : null}
            {loading ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}
          </button>
        </form>

        <p className="auth-switch">
          {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}
          {' '}
          <button onClick={switchMode}>{mode === 'login' ? 'Register' : 'Sign in'}</button>
        </p>
      </div>
    </div>
  );
}
