import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { loginThunk } from '../store/authSlice.js';

export default function Login() {
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('admin123');
  const status = useSelector((s) => s.auth.status);
  const error = useSelector((s) => s.auth.error);
  const token = useSelector((s) => s.auth.token);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  useEffect(() => { if (token) navigate(from, { replace: true }); }, [token, from, navigate]);

  const onSubmit = (e) => { e.preventDefault(); dispatch(loginThunk({ email, password })); };
  
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      background: 'linear-gradient(135deg, var(--brand-50) 0%, var(--bg) 100%)',
      padding: '1rem'
    }}>
      <form className="card" onSubmit={onSubmit} aria-label="Login form" style={{ width: '100%', maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔐</div>
          <h2 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 700 }}>Sign in</h2>
          <p style={{ marginTop: '0.5rem', color: 'var(--muted)', fontSize: '0.875rem' }}>
            Welcome back! Please sign in to continue.
          </p>
        </div>
        
        <label style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <span style={{ fontWeight: 500, fontSize: '0.875rem' }}>Email</span>
          <input 
            type="email"
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required
            placeholder="Enter your email"
          />
        </label>
        
        <label style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <span style={{ fontWeight: 500, fontSize: '0.875rem' }}>Password</span>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required
            placeholder="Enter your password"
          />
        </label>
        
        {error && (
          <div role="alert" style={{ 
            padding: '0.75rem', 
            background: 'var(--danger-light)', 
            color: 'var(--danger)', 
            borderRadius: '0.5rem',
            marginBottom: '1rem',
            fontSize: '0.875rem',
            fontWeight: 500
          }}>
            {error}
          </div>
        )}
        
        <button 
          type="submit"
          className="primary" 
          disabled={status === 'loading'}
          style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '0.75rem' }}
        >
          {status === 'loading' ? '⏳ Signing in…' : '🚀 Login'}
        </button>
      </form>
    </div>
  );
}
