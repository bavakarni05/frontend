import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CoursesView from './components/CoursesView';
import WorkshopsView from './components/WorkshopsView';
import AuthModal from './components/AuthModal';
import Footer from './components/Footer';
import { api } from './services/api';
import './index.css';

function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('home');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login');
  const [authNotice, setAuthNotice] = useState(null);
  const [pendingTab, setPendingTab] = useState(null);

  // Check existing token session on app start
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      api
        .getMe()
        .then((data) => {
          setUser(data.user);
        })
        .catch((err) => {
          console.warn('Session expired or invalid:', err.message);
          localStorage.removeItem('token');
        });
    }
  }, []);

  const openAuthModal = (mode = 'login', notice = null, targetTab = null) => {
    setAuthModalMode(mode);
    setAuthNotice(notice);
    setPendingTab(targetTab);
    setAuthModalOpen(true);
  };

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    if (pendingTab) {
      setActiveTab(pendingTab);
      setPendingTab(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setActiveTab('home');
  };

  const handleExploreCourses = () => {
    if (!user) {
      openAuthModal('login', 'Please sign in or create an account to view and access Courses.', 'courses');
    } else {
      setActiveTab('courses');
    }
  };

  const handleBrowseWorkshops = () => {
    if (!user) {
      openAuthModal('login', 'Please sign in or create an account to view and access Workshops.', 'workshops');
    } else {
      setActiveTab('workshops');
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-main)' }}>
      {/* Top Header Navigation */}
      <Navbar
        user={user}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openAuthModal={(mode, notice) => openAuthModal(mode, notice, null)}
        onLogout={handleLogout}
      />

      {/* Main View Router */}
      <main style={{ flex: 1 }}>
        {activeTab === 'home' && (
          <>
            <Hero
              onExploreCourses={handleExploreCourses}
              onBrowseWorkshops={handleBrowseWorkshops}
            />
            
            {/* Direct preview sections on homepage */}
            <div style={{ paddingTop: '20px' }}>
              {!user ? (
                <div className="container" style={{ textAlign: 'center', padding: '60px 24px', backgroundColor: '#ffffff', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-lg)', margin: '40px auto 60px' }}>
                  <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '12px' }}>
                    Access Full Catalog & Live Masterclasses
                  </h2>
                  <p style={{ fontSize: '1rem', color: 'var(--text-muted)', maxWidth: '520px', margin: '0 auto 24px' }}>
                    Courses and Workshops are protected views. Please sign in or create a new account to unlock full curriculum content.
                  </p>
                  <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                    <button className="btn btn-primary" onClick={() => openAuthModal('login', null, 'courses')}>
                      Sign In to Explore
                    </button>
                    <button className="btn btn-outline" onClick={() => openAuthModal('signup', null, 'courses')}>
                      Create New Account
                    </button>
                  </div>
                </div>
              ) : (
                <CoursesView />
              )}
            </div>
          </>
        )}

        {activeTab === 'courses' && <CoursesView />}

        {activeTab === 'workshops' && <WorkshopsView />}
      </main>

      {/* Footer */}
      <Footer />

      {/* Single Toggle Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authModalMode}
        noticeMessage={authNotice}
        onAuthSuccess={handleAuthSuccess}
      />
    </div>
  );
}

export default App;
