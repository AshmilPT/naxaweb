import React, { useEffect, useState } from 'react';

const SuccessMessage = ({ onReset, onRedirect }) => {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    const redirect = setTimeout(() => {
      onRedirect('dashboard');
    }, 5000);

    return () => {
      clearInterval(timer);
      clearTimeout(redirect);
    };
  }, [onRedirect]);

  return (
    <div className="success-container" style={{ textAlign: 'center', padding: '2rem' }}>
      <div className="success-icon" style={{ fontSize: '4rem', color: 'var(--accent-glow)', marginBottom: '1rem' }}>✓</div>
      <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>your order taken</h2>
      
      {window.location.protocol === 'file:' && (
        <div style={{ background: 'rgba(0, 210, 255, 0.1)', padding: '1rem', borderRadius: '12px', marginBottom: '1.5rem', border: '1px solid var(--accent-glow)' }}>
          <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Since you are running offline, please click below to send us your details via email:</p>
          <a 
            href="mailto:NAXAWEB@GMAIL.COM?subject=New Order Request&body=Please send this email to complete your order."
            className="btn-submit"
            style={{ display: 'inline-block', textDecoration: 'none', fontSize: '1rem' }}
          >
            📧 Send Email to NAXAWEB
          </a>
        </div>
      )}

      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        Redirecting to home in {countdown} seconds...
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <button className="btn-submit" onClick={() => onRedirect('dashboard')}>Go Home Now</button>
        <button className="btn-secondary" onClick={onReset}>Submit Another Request</button>
      </div>
    </div>
  );
};

export default SuccessMessage;
