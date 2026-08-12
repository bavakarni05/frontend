import React from 'react';
import { ArrowRight, BookOpen, Calendar, ShieldCheck } from 'lucide-react';

const Hero = ({ onExploreCourses, onBrowseWorkshops }) => {
  return (
    <section className="hero-section">
      <div className="container">
        {/* Top Minimalist Pill */}
        <div className="hero-pill">
          <ShieldCheck size={16} />
          <span>Minimalist Learning • Zero Distractions</span>
        </div>

        {/* Hero Title */}
        <h1 className="hero-title">
          Master Modern Tech with Clean, Hands-On Education.
        </h1>

        {/* Hero Subtitle */}
        <p className="hero-subtitle">
          Elevate your skill set through expert-led courses and interactive live workshops. Simple, minimalist architecture engineered for focus.
        </p>

        {/* Actions */}
        <div className="hero-actions">
          <button className="btn btn-primary" onClick={onExploreCourses} style={{ padding: '12px 24px' }}>
            <BookOpen size={18} />
            Explore Courses
            <ArrowRight size={16} />
          </button>
          
          <button className="btn btn-outline" onClick={onBrowseWorkshops} style={{ padding: '12px 24px' }}>
            <Calendar size={18} />
            View Workshops
          </button>
        </div>

        {/* Feature Highlights Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '20px',
            marginTop: '64px',
            textAlign: 'left'
          }}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-lg)',
              padding: '24px',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                backgroundColor: 'var(--bg-subtle)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-primary)',
                marginBottom: '16px'
              }}
            >
              <BookOpen size={20} />
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>
              Structured Learning Paths
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Curated modules built around real-world industry stack: Express, React, Node, and MongoDB Atlas.
            </p>
          </div>

          <div
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-lg)',
              padding: '24px',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                backgroundColor: 'var(--bg-subtle)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-primary)',
                marginBottom: '16px'
              }}
            >
              <Calendar size={20} />
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>
              Live Masterclasses
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Join senior engineers and security architects for interactive deep-dive coding sessions.
            </p>
          </div>

          <div
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-lg)',
              padding: '24px',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                backgroundColor: 'var(--bg-subtle)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-primary)',
                marginBottom: '16px'
              }}
            >
              <ShieldCheck size={20} />
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>
              JWT & Security Standards
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Learn robust authentication, salted password hashing, and token-based API protection.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
