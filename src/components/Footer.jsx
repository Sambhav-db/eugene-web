import React from 'react';

function Footer() {
  return (
    <footer className="d-flex justify-content-between align-items-center px-4 py-3">
      <div className="text-muted small">
        © 2025 Homi All rights reserved.
      </div>
      <div className="d-flex gap-3 small">
        <a href="#" className="text-decoration-none text-muted">Privacy Policy</a>
        <a href="#" className="text-decoration-none text-muted">Terms of Service</a>
        <a href="#" className="text-decoration-none text-muted">Help Center</a>
      </div>
    </footer>
  );
}

export default Footer;
