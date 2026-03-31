import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Globe, Briefcase, LogOut, Compass
} from 'lucide-react';
import AuthService from '../services/auth.service';

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    AuthService.logout();
    navigate('/');
  };

  const user = AuthService.getCurrentUser();
  const initials = user?.username?.[0]?.toUpperCase() || 'T';

  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <Compass size={20} color="white" strokeWidth={2} />
        </div>
        <span className="sidebar-logo-text">Yatra</span>
      </div>

      {/* User Info */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '0.75rem',
        padding: '0.75rem 1rem', marginBottom: '1.5rem',
        background: 'rgba(240,200,150,0.05)', borderRadius: '12px',
        border: '1px solid var(--border)'
      }}>
        <div style={{
          width: '38px', height: '38px', borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--primary), var(--accent))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 800, fontSize: '0.9rem', color: 'white', flexShrink: 0,
          boxShadow: '0 2px 10px rgba(194,98,45,0.4)'
        }}>
          {initials}
        </div>
        <div style={{ overflow: 'hidden' }}>
          <p style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {user?.username || 'Traveler'}
          </p>
          <p style={{ fontSize: '0.7rem', color: 'var(--accent-light)', fontWeight: 600 }}>✦ Explorer</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        <span className="sidebar-nav-label">Navigation</span>

        <NavLink
          to="/dashboard"
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          id="nav-dashboard"
        >
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink
          to="/destinations"
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          id="nav-destinations"
        >
          <Globe size={18} />
          Explore India
        </NavLink>

        <NavLink
          to="/mytrip"
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          id="nav-mytrip"
        >
          <Briefcase size={18} />
          My Trip
        </NavLink>
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        {/* Decorative separator */}
        <div style={{
          padding: '0.6rem 1rem',
          marginBottom: '0.75rem',
          background: 'rgba(212,168,67,0.06)',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', flexShrink: 0 }} />
          <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: "'Nunito', sans-serif" }}>
            Explore · Plan · Discover
          </p>
        </div>
        <button className="logout-btn" onClick={handleLogout} id="logout-btn">
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
