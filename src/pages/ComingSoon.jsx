import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

export default function ComingSoon() {
  const { pageName } = useParams();

  // Format pageName for user friendly display (e.g. form_advanced.html -> Form Advanced)
  const formatPageName = (path) => {
    if (!path) return '';
    return path
      .replace('.html', '')
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  // Countdown timer logic
  const [timeLeft, setTimeLeft] = useState({
    days: 12,
    hours: 8,
    minutes: 45,
    seconds: 30
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        clearInterval(interval);
        return prev;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const padZero = (num) => String(num).padStart(2, '0');

  return (
    <div className="error-page" style={{ minHeight: 'calc(100vh - 120px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="error-content" style={{ maxWidth: '560px', width: '100%' }}>
        <div className="status-page-icon">
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 6v6l4 2"/>
          </svg>
        </div>
        <div className="error-title">
          {pageName ? `${formatPageName(pageName)}` : 'Coming soon'}
        </div>
        <div className="error-message">
          {pageName ? (
            <>
              The <strong>{formatPageName(pageName)}</strong> page is currently being migrated to React.
              We are putting the finishing touches on this component. Stay tuned!
            </>
          ) : (
            "Something exciting is on the way. We're putting the finishing touches on a brand-new Gentelella v4 — sign up below and we'll let you know the moment it's ready."
          )}
        </div>

        <div className="countdown" id="countdown" style={{ display: 'flex', justifyContent: 'center', gap: '15px', margin: '25px 0' }}>
          <div className="countdown-cell">
            <div className="num">{padZero(timeLeft.days)}</div>
            <div className="lbl">Days</div>
          </div>
          <div className="countdown-cell">
            <div className="num">{padZero(timeLeft.hours)}</div>
            <div className="lbl">Hours</div>
          </div>
          <div className="countdown-cell">
            <div className="num">{padZero(timeLeft.minutes)}</div>
            <div className="lbl">Minutes</div>
          </div>
          <div className="countdown-cell">
            <div className="num">{padZero(timeLeft.seconds)}</div>
            <div className="lbl">Seconds</div>
          </div>
        </div>

        <form className="coming-soon-form" id="notify-form" onSubmit={(e) => {
          e.preventDefault();
          alert('Notification registration successful!');
        }}>
          <div className="input-group" style={{ flex: 1 }}>
            <input type="email" placeholder="Enter your email address" required aria-label="Email" className="form-control" style={{ width: '100%', padding: '10px 15px', borderRadius: '4px', border: '1px solid var(--border-color)' }} />
          </div>
          <button className="btn btn-primary" type="submit" style={{ height: '100%' }}>Notify me</button>
        </form>
      </div>
    </div>
  );
}
