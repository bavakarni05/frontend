import React from 'react';
import { BookOpen, Calendar, LogIn, LogOut, Sparkles } from 'lucide-react';

const Navbar = ({
  user,
  activeTab,
  setActiveTab,
  openAuthModal,
  onLogout
}) => {
  const handleNavClick = (tabName) => {
    if (!user && (tabName === 'courses' || tabName === 'workshops')) {
      // Require auth for Courses & Workshops if user is not signed in
      openAuthModal(tabName, `Please sign in or create an account to access ${tabName.charAt(0).toUpperCase() + tabName.slice(1)}.`);
    } else {
      setActiveTab(tabName);
    }
  };

  return (
    <header className="navbar-header">
      <div className="container navbar-inner">
        {/* Brand Logo */}
        <div className="brand-logo" onClick={() => setActiveTab('home')} style={{ cursor: 'pointer' }}>
          <div className="brand-icon">
            <Sparkles size={18} />
          </div>
          <span>Lumina Learn</span>
        </div>

        {/* Navigation Items */}
        <nav className="nav-menu">
          <button
            className={`nav-link ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => setActiveTab('home')}
          >
            Home
          </button>
          
          <button
            className={`nav-link ${activeTab === 'courses' ? 'active' : ''}`}
            onClick={() => handleNavClick('courses')}
          >
            <BookOpen size={16} />
            Courses
          </button>
          
          <button
            className={`nav-link ${activeTab === 'workshops' ? 'active' : ''}`}
            onClick={() => handleNavClick('workshops')}
          >
            <Calendar size={16} />
            Workshops
          </button>
        </nav>

        {/* User Auth Action */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div className="user-profile-badge">
                <div className="avatar">
                  {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: '700', lineHeight: 1.2 }}>
                    {user.name}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    @{user.username}
                  </span>
                </div>
              </div>
              <button
                className="btn btn-outline btn-sm"
                onClick={onLogout}
                title="Log Out"
              >
                <LogOut size={14} />
                Sign Out
              </button>
            </div>
          ) : (
            <button
              className="btn btn-primary"
              onClick={() => openAuthModal('login', null)}
            >
              <LogIn size={16} />
              Login / Sign Up
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
