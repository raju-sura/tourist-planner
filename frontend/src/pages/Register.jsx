import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from '../services/auth.service';
import { UserPlus, Compass, MapPin, Eye, EyeOff } from 'lucide-react';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [successful, setSuccessful] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleRegister = e => {
    e.preventDefault();
    setMessage('');
    AuthService.register(username, email, password).then(
      res => {
        setMessage(res.data.message);
        setSuccessful(true);
        setTimeout(() => navigate('/'), 2000);
      },
      err => {
        setMessage(err.response?.data?.message || 'Registration failed.');
        setSuccessful(false);
      }
    );
  };

  return (
    <div className="auth-page">
      {/* Left panel */}
      <div className="auth-sidebar">
        <div className="auth-sidebar-ring" />

        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div style={{
            width: 80, height: 80, borderRadius: '20px',
            background: 'linear-gradient(135deg, #d4a843, #c2622d)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 1.75rem',
            boxShadow: '0 0 50px rgba(212,168,67,0.45), inset 0 1px 0 rgba(255,255,255,0.15)'
          }}>
            <Compass size={38} color="white" strokeWidth={1.8} />
          </div>

          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '2.5rem', marginBottom: '0.5rem',
            background: 'linear-gradient(135deg, #d4a843, #e07a47)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
          }}>
            Join Yatra
          </h1>
          <p style={{ fontSize: '0.85rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(196,172,146,0.6)', marginBottom: '0.75rem' }}>
            Your journey begins here
          </p>
          <p style={{ color: 'rgba(196,172,146,0.8)', fontSize: '0.95rem', maxWidth: '260px', margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
            Start planning your dream Indian adventures today — free to join.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', maxWidth: '290px', margin: '0 auto' }}>
            {[
              { icon: '🏛️', text: 'Personalised Itineraries' },
              { icon: '💳', text: 'Transparent Budget Estimates' },
              { icon: '🗓️', text: 'Day-wise Activity Planning' },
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

          {/* Decorative dots */}
          <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'center', marginTop: '2rem' }}>
            {[...Array(5)].map((_, i) => (
              <div key={i} style={{
                width: 6, height: 6, borderRadius: '50%',
                background: i === 2 ? '#d4a843' : 'rgba(212,168,67,0.3)'
              }} />
            ))}
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="auth-form-area">
        <div className="auth-form-box animate-in">

          <div style={{ marginBottom: '2.5rem' }}>
            <p style={{ fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-light)', fontWeight: 700, marginBottom: '0.5rem', fontFamily: "'Nunito', sans-serif" }}>
              New account
            </p>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Playfair Display', serif", marginBottom: '0.5rem' }}>Create your account</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Fill in your details to start exploring India.</p>
          </div>

          <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(240,200,150,0.15), transparent)', marginBottom: '2rem' }} />

          <form onSubmit={handleRegister}>
            <div className="mb-4">
              <label className="form-label">Username</label>
              <input type="text" placeholder="Choose a username"
                value={username} onChange={e => setUsername(e.target.value)} required
                style={{ marginBottom: 0 }} id="register-username" />
            </div>

            <div className="mb-4">
              <label className="form-label">Email Address</label>
              <input type="email" placeholder="your@email.com"
                value={email} onChange={e => setEmail(e.target.value)} required
                style={{ marginBottom: 0 }} id="register-email" />
            </div>

            <div className="mb-6">
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="Create a strong password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  style={{ paddingRight: '3rem', marginBottom: 0 }}
                  id="register-password"
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  style={{ position: 'absolute', right: '0.9rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 0 }}>
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {message && (
              <div className="mb-4" style={{
                padding: '0.75rem 1rem', borderRadius: '8px',
                background: successful ? 'rgba(107,158,122,0.1)' : 'rgba(232,97,74,0.1)',
                border: `1px solid ${successful ? 'rgba(107,158,122,0.3)' : 'rgba(232,97,74,0.25)'}`,
                color: successful ? '#9dcfad' : '#f0a090', fontSize: '0.875rem',
                fontFamily: "'Nunito', sans-serif"
              }}>
                {message}
              </div>
            )}

            <button type="submit" className="btn btn-accent w-full"
              id="register-submit"
              style={{ padding: '0.9rem', fontSize: '0.95rem', justifyContent: 'center', borderRadius: '12px' }}>
              <UserPlus size={17} />
              Create Account
            </button>
          </form>

          <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(240,200,150,0.12), transparent)', margin: '2rem 0' }} />

          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.875rem', fontFamily: "'Nunito', sans-serif" }}>
            Already have an account?{' '}
            <span onClick={() => navigate('/')}
              style={{ color: 'var(--primary-light)', cursor: 'pointer', fontWeight: 700 }}>
              Sign in
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
