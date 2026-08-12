import React, { useState, useEffect } from 'react';
import { X, User, Mail, Lock, UserCheck, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { api } from '../services/api';

const AuthModal = ({
  isOpen,
  onClose,
  initialMode = 'login',
  noticeMessage = null,
  onAuthSuccess
}) => {
  const [mode, setMode] = useState(initialMode); // 'login' or 'signup'
  
  // Form State
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    setMode(initialMode);
    setError('');
    setSuccess('');
  }, [initialMode, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (mode === 'login') {
        // Login Requirements: Username, Password
        if (!username || !password) {
          throw new Error('Please enter both Username and Password.');
        }
        const data = await api.login(username, password);
        localStorage.setItem('token', data.token);
        setSuccess('Login successful! Redirecting...');
        setTimeout(() => {
          onAuthSuccess(data.user);
          onClose();
        }, 600);
      } else {
        // Sign Up Requirements: Name, Username, Mail ID, Password
        if (!name || !username || !email || !password) {
          throw new Error('Please fill in all fields: Name, Username, Mail ID, and Password.');
        }
        if (!email.includes('@')) {
          throw new Error('Please enter a valid Mail ID.');
        }
        if (password.length < 6) {
          throw new Error('Password must be at least 6 characters long.');
        }
        const data = await api.signup(name, username, email, password);
        localStorage.setItem('token', data.token);
        setSuccess(data.message || 'Account created successfully!');
        setTimeout(() => {
          onAuthSuccess(data.user);
          onClose();
        }, 600);
      }
    } catch (err) {
      setError(err.message || 'An error occurred during authentication.');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleMode = (targetMode) => {
    setMode(targetMode);
    setError('');
    setSuccess('');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>

          {noticeMessage && (
            <div className="auth-notice-banner">
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{noticeMessage}</span>
            </div>
          )}

          {/* Single Toggle View Tabs */}
          <div className="auth-toggle-wrapper">
            <button
              type="button"
              className={`auth-toggle-tab ${mode === 'login' ? 'active' : ''}`}
              onClick={() => handleToggleMode('login')}
            >
              Sign In
            </button>
            <button
              type="button"
              className={`auth-toggle-tab ${mode === 'signup' ? 'active' : ''}`}
              onClick={() => handleToggleMode('signup')}
            >
              New Account
            </button>
          </div>
        </div>

        {/* Modal Form Body */}
        <div style={{ padding: '0 24px 28px' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '6px', textAlign: 'center' }}>
            {mode === 'login' ? 'Welcome Back' : 'Create an Account'}
          </h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', textAlign: 'center', marginBottom: '20px' }}>
            {mode === 'login'
              ? 'Enter your Username and Password to access Courses & Workshops'
              : 'Fill in your details below to get started with Lumina Learn'}
          </p>

          {error && (
            <div className="error-alert">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="success-alert">
              <CheckCircle2 size={16} />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* SIGN UP FIELD: Name */}
            {mode === 'signup' && (
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <div className="form-input-wrapper">
                  <UserCheck size={18} className="form-input-icon" />
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Alex Morgan"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            {/* COMMON FIELD: Username */}
            <div className="form-group">
              <label className="form-label">Username</label>
              <div className="form-input-wrapper">
                <User size={18} className="form-input-icon" />
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. alexmorgan"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* SIGN UP FIELD: Mail ID */}
            {mode === 'signup' && (
              <div className="form-group">
                <label className="form-label">Mail ID (Email)</label>
                <div className="form-input-wrapper">
                  <Mail size={18} className="form-input-icon" />
                  <input
                    type="email"
                    className="form-input"
                    placeholder="alex@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            {/* COMMON FIELD: Password */}
            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="form-input-wrapper">
                <Lock size={18} className="form-input-icon" />
                <input
                  type="password"
                  className="form-input"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-primary btn-full"
              disabled={loading}
              style={{ marginTop: '12px', padding: '12px' }}
            >
              {loading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <span>{mode === 'login' ? 'Sign In to Access' : 'Create Account & Continue'}</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Toggle Hint Footer */}
          <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            {mode === 'login' ? (
              <span>
                New user?{' '}
                <button
                  type="button"
                  style={{ color: 'var(--accent-blue)', fontWeight: 600, textDecoration: 'underline' }}
                  onClick={() => handleToggleMode('signup')}
                >
                  Create an account
                </button>
              </span>
            ) : (
              <span>
                Already registered?{' '}
                <button
                  type="button"
                  style={{ color: 'var(--accent-blue)', fontWeight: 600, textDecoration: 'underline' }}
                  onClick={() => handleToggleMode('login')}
                >
                  Sign in here
                </button>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
