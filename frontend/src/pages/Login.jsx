import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from '../services/auth.service';
import { Compass, MapPin, Eye, EyeOff, LogIn, Star } from 'lucide-react';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = e => {
    e.preventDefault();
    setMessage('');
    setLoading(true);
    AuthService.login(username, password).then(
      () => navigate('/dashboard'),
      err => {
        setMessage(err.response?.data?.message || 'Invalid credentials. Please try again.');
        setLoading(false);
      }
    );
  };

  return (
    <div className="auth-page">
      {/* Left visual panel */}
      <div className="auth-sidebar">
        <div className="auth-sidebar-ring" />

        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          {/* Logo Icon */}
          <div style={{
            width: 80, height: 80, borderRadius: '20px',
            background: 'linear-gradient(135deg, #c2622d, #d4a843)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 1.75rem',
            boxShadow: '0 0 50px rgba(194,98,45,0.5), inset 0 1px 0 rgba(255,255,255,0.15)'
          }}>
            <Compass size={38} color="white" strokeWidth={1.8} />
          </div>

          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '2.5rem', marginBottom: '0.5rem',
            background: 'linear-gradient(135deg, #f0c96b, #e07a47)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
          }}>
            Yatra
          </h1>
          <p style={{ fontSize: '0.85rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(196,172,146,0.6)', marginBottom: '0.75rem' }}>
            Explore · Discover · Wander
          </p>
          <p style={{ color: 'rgba(196,172,146,0.8)', fontSize: '0.95rem', maxWidth: '260px', margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
            Your premium companion for unforgettable Indian journeys.
          </p>

          {/* Feature chips */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', maxWidth: '290px', margin: '0 auto' }}>
            {[
              { icon: '🗺️', text: '58+ Curated Destinations' },
              { icon: '📅', text: 'Smart Day-wise Itineraries' },
              { icon: '💰', text: 'Budget & Cost Estimator' },
            ].map(f => (
              <div key={f.text} style={{
                display: 'flex', alignItems: 'center', gap: '0.85rem',
                padding: '0.7rem 1rem',
                background: 'rgba(240,200,150,0.06)',
                borderRadius: '10px',
                border: '1px solid rgba(240,200,150,0.1)',
                textAlign: 'left'
              }}>
                <span style={{ fontSize: '1.1rem' }}>{f.icon}</span>
                <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'rgba(245,239,230,0.85)', fontFamily: "'Nunito', sans-serif" }}>{f.text}</span>
              </div>
            ))}
          </div>

          {/* Stars */}
          <div style={{ display: 'flex', gap: '0.3rem', justifyContent: 'center', marginTop: '2rem' }}>
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill="#d4a843" color="#d4a843" />
            ))}
            <span style={{ fontSize: '0.8rem', color: 'rgba(196,172,146,0.7)', marginLeft: '0.5rem', fontFamily: "'Nunito', sans-serif" }}>Trusted by travelers</span>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="auth-form-area">
        <div className="auth-form-box animate-in">

          {/* Header */}
          <div style={{ marginBottom: '2.5rem' }}>
            <p style={{ fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--primary-light)', fontWeight: 700, marginBottom: '0.5rem', fontFamily: "'Nunito', sans-serif" }}>
              Welcome back
            </p>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Playfair Display', serif", marginBottom: '0.5rem' }}>Sign in to Yatra</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Continue your adventure where you left off.</p>
          </div>

          {/* Separator */}
          <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(240,200,150,0.15), transparent)', marginBottom: '2rem' }} />

          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="form-label">Username</label>
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                required
                style={{ marginBottom: 0 }}
                id="login-username"
              />
            </div>

            <div className="mb-6">
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  style={{ paddingRight: '3rem', marginBottom: 0 }}
                  id="login-password"
                />
                <button type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{
                    position: 'absolute', right: '0.9rem', top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 0
                  }}>
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {message && (
              <div className="mb-4" style={{
                padding: '0.75rem 1rem', borderRadius: '8px',
                background: 'rgba(232,97,74,0.1)', border: '1px solid rgba(232,97,74,0.25)',
                color: '#f0a090', fontSize: '0.875rem',
                fontFamily: "'Nunito', sans-serif"
              }}>
                {message}
              </div>
            )}

            <button type="submit" className="btn btn-primary w-full" disabled={loading}
              id="login-submit"
              style={{ padding: '0.9rem', fontSize: '0.95rem', justifyContent: 'center', borderRadius: '12px' }}>
              <LogIn size={17} />
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(240,200,150,0.12), transparent)', margin: '2rem 0' }} />

          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.875rem', fontFamily: "'Nunito', sans-serif" }}>
            Don't have an account?{' '}
            <span onClick={() => navigate('/register')}
              style={{ color: 'var(--accent-light)', cursor: 'pointer', fontWeight: 700 }}>
              Create one free
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
