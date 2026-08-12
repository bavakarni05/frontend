import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
        <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--text-main)' }}>
          Lumina Learn Platform
        </div>
        <p style={{ maxWidth: '460px', margin: '0 auto', fontSize: '0.875rem' }}>
          Minimalist, high-performance web architecture powered by Node.js, Express, MongoDB Atlas, and JWT Authentication.
        </p>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-subtle)', marginTop: '8px' }}>
          © {new Date().getFullYear()} Lumina Learn. All rights reserved. Zero Gradients Design System.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
