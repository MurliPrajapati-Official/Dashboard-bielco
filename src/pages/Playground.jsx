import React, { useState, useEffect, useRef } from 'react';
import { showToast } from '../v4/toast.js';

export default function Playground() {
  // Navigation active section tracking
  const [activeSec, setActiveSec] = useState('buttons');

  // Submit spinner state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitText, setSubmitText] = useState('Save Changes');

  // List lifecycle states: 'idle' | 'loading' | 'loaded' | 'empty' | 'error'
  const [lifecycleState, setLifecycleState] = useState('idle');
  const [lifecycleData, setLifecycleData] = useState([]);

  // Toast example
  const triggerToast = (msg, type) => {
    showToast(msg, { variant: type });
  };

  // Lifecycle simulator
  const runLifecycle = (state) => {
    setLifecycleState('loading');
    setTimeout(() => {
      setLifecycleState(state);
      if (state === 'loaded') {
        setLifecycleData([
          { name: 'Sarah K.', plan: 'Pro', status: 'Active', mrr: '$199' },
          { name: 'Michael R.', plan: 'Business', status: 'Active', mrr: '$499' },
          { name: 'Emily W.', plan: 'Starter', status: 'Pending', mrr: '$49' },
          { name: 'Diego R.', plan: 'Pro', status: 'Active', mrr: '$199' }
        ]);
      } else {
        setLifecycleData([]);
      }
    }, 800);
  };

  // Submit form handler
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setSubmitText('Saving...');
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitText('Save Changes');
      triggerToast('Saved successfully ✓', 'success');
    }, 1500);
  };

  // Removable chips list
  const [chips, setChips] = useState(['Vue', 'React', 'Angular', 'Svelte', 'Solid']);
  const removeChip = (chipToRemove) => {
    setChips(prev => prev.filter(c => c !== chipToRemove));
    triggerToast(`Removed ${chipToRemove}`, 'info');
  };

  // Scrollspy helper
  const sectionRefs = {
    buttons: useRef(null),
    status: useRef(null),
    alerts: useRef(null),
    lifecycle: useRef(null),
    spinner: useRef(null)
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 120;
      for (const [key, ref] of Object.entries(sectionRefs)) {
        if (ref.current) {
          const top = ref.current.offsetTop;
          const height = ref.current.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSec(key);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    sectionRefs[id].current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSec(id);
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <div className="page-pretitle">Developer</div>
            <h1 className="page-title">React Component Playground</h1>
          </div>
        </div>
      </div>

      <div className="banner banner-info" style={{ marginBottom: '20px' }}>
        <svg className="banner-icon" width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="8" cy="8" r="6"/>
          <path d="M8 5v.01M8 7v4"/>
        </svg>
        <div className="banner-body">
          <strong>Interactive Demo</strong> — This playground showcases the core Gentelella v4 styles, buttons, inputs, alerts, and asynchronous states refactored as interactive React components.
        </div>
      </div>

      <div className="playground-layout">
        {/* Left rail jump nav */}
        <aside className="pg-nav">
          <div className="pg-nav-label">Components</div>
          <button className={`pg-nav-link ${activeSec === 'buttons' ? 'active' : ''}`} onClick={() => scrollToSection('buttons')}>Buttons</button>
          <button className={`pg-nav-link ${activeSec === 'status' ? 'active' : ''}`} onClick={() => scrollToSection('status')}>Chips & Badges</button>
          <button className={`pg-nav-link ${activeSec === 'alerts' ? 'active' : ''}`} onClick={() => scrollToSection('alerts')}>Alerts & Toasts</button>
          <div className="pg-nav-label" style={{ marginTop: '14px' }}>Async States</div>
          <button className={`pg-nav-link ${activeSec === 'lifecycle' ? 'active' : ''}`} onClick={() => scrollToSection('lifecycle')}>List Lifecycle</button>
          <button className={`pg-nav-link ${activeSec === 'spinner' ? 'active' : ''}`} onClick={() => scrollToSection('spinner')}>Submit Spinner</button>
        </aside>

        {/* Content area */}
        <div className="pg-content">
          {/* Buttons Section */}
          <section className="pg-block" id="buttons" ref={sectionRefs.buttons}>
            <h2>Buttons</h2>
            <div className="pg-card">
              <div className="pg-preview" style={{ padding: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button className="btn btn-primary">Primary</button>
                <button className="btn btn-outline">Outline</button>
                <button className="btn btn-ghost">Ghost</button>
                <button className="btn btn-danger">Danger</button>
                <button className="btn btn-primary btn-sm">Small</button>
                <button className="btn btn-primary" disabled>Disabled</button>
              </div>
            </div>
          </section>

          {/* Chips & Badges Section */}
          <section className="pg-block" id="status" ref={sectionRefs.status}>
            <h2>Chips & Badges</h2>
            <div className="pg-card">
              <div className="pg-preview" style={{ padding: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                <span className="status status-green">Active</span>
                <span className="status status-yellow">Pending</span>
                <span className="status status-red">Failed</span>
                <span className="status status-blue">Info</span>
                
                {chips.map(chip => (
                  <span className="chip" key={chip}>
                    {chip}
                    <button className="chip-close" onClick={() => removeChip(chip)} aria-label={`Remove ${chip}`}>×</button>
                  </span>
                ))}
                {chips.length === 0 && (
                  <button className="btn btn-outline btn-sm" onClick={() => setChips(['React', 'Vite', 'SCSS'])}>Reset Tags</button>
                )}
              </div>
            </div>
          </section>

          {/* Alerts & Toasts Section */}
          <section className="pg-block" id="alerts" ref={sectionRefs.alerts}>
            <h2>Alerts & Toasts</h2>
            <div className="pg-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div className="banner banner-info">
                <svg className="banner-icon" width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
                  <circle cx="8" cy="8" r="6"/><path d="M8 5v.01M8 7v4"/>
                </svg>
                <div className="banner-body"><strong>Information:</strong> This is a standard info banner.</div>
              </div>
              <div className="banner banner-danger">
                <svg className="banner-icon" width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
                  <circle cx="8" cy="8" r="6"/><path d="M5 5l6 6M11 5l-6 6"/>
                </svg>
                <div className="banner-body"><strong>Error:</strong> Something went wrong. Please check again.</div>
              </div>
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button className="btn btn-primary" onClick={() => triggerToast('Action completed successfully ✓', 'success')}>Trigger Success Toast</button>
                <button className="btn btn-danger" onClick={() => triggerToast('An error occurred during save ✗', 'error')}>Trigger Error Toast</button>
              </div>
            </div>
          </section>

          {/* List Lifecycle Section */}
          <section className="pg-block" id="lifecycle" ref={sectionRefs.lifecycle}>
            <h2>List Lifecycle</h2>
            <div className="pg-card" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
                <button className="btn btn-outline btn-sm" onClick={() => runLifecycle('loaded')}>Simulate Success</button>
                <button className="btn btn-outline btn-sm" onClick={() => runLifecycle('empty')}>Simulate Empty</button>
                <button className="btn btn-outline btn-sm" onClick={() => runLifecycle('error')}>Simulate Error</button>
                <button className="btn btn-outline btn-sm" onClick={() => { setLifecycleState('idle'); setLifecycleData([]); }}>Reset</button>
              </div>

              <div className="lifecycle-container" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '15px', minHeight: '180px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                {lifecycleState === 'idle' && (
                  <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>
                    Click a button above to simulate dynamic API loading lifecycle.
                  </div>
                )}

                {lifecycleState === 'loading' && (
                  <table className="table" style={{ width: '100%' }}>
                    <thead>
                      <tr><th>Customer</th><th>Plan</th><th>Status</th><th style={{ textAlign: 'right' }}>MRR</th></tr>
                    </thead>
                    <tbody>
                      {[1, 2, 3, 4].map(idx => (
                        <tr key={idx}>
                          <td><span className="skeleton skeleton-text" style={{ width: '70%' }}></span></td>
                          <td><span className="skeleton skeleton-text" style={{ width: '50%' }}></span></td>
                          <td><span className="skeleton skeleton-text" style={{ width: '40%' }}></span></td>
                          <td><span className="skeleton skeleton-text" style={{ width: '30%', float: 'right' }}></span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {lifecycleState === 'loaded' && (
                  <table className="table" style={{ width: '100%' }}>
                    <thead>
                      <tr><th>Customer</th><th>Plan</th><th>Status</th><th style={{ textAlign: 'right' }}>MRR</th></tr>
                    </thead>
                    <tbody>
                      {lifecycleData.map((r, i) => (
                        <tr key={i}>
                          <td className="cell-strong">{r.name}</td>
                          <td><span className="chip">{r.plan}</span></td>
                          <td>
                            <span className={`status status-${r.status === 'Active' ? 'green' : 'yellow'}`}>
                              {r.status}
                            </span>
                          </td>
                          <td className="cell-strong" style={{ textAlign: 'right' }}>{r.mrr}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {lifecycleState === 'empty' && (
                  <div className="empty-state" style={{ padding: '20px 0' }}>
                    <div className="empty-state-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <circle cx="11" cy="11" r="7"/><path d="M16 16l4 4"/>
                      </svg>
                    </div>
                    <div className="empty-state-title">No customers found</div>
                    <div className="empty-state-text">There are no records matching your request.</div>
                  </div>
                )}

                {lifecycleState === 'error' && (
                  <div className="banner banner-danger" style={{ margin: 0 }}>
                    <svg className="banner-icon" width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
                      <circle cx="8" cy="8" r="6"/><path d="M5 5l6 6M11 5l-6 6"/>
                    </svg>
                    <div className="banner-body"><strong>Couldn't load customers.</strong> Check your network connection.</div>
                    <div className="banner-actions">
                      <button className="btn btn-outline btn-sm" onClick={() => runLifecycle('loaded')}>Retry</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Submit Spinner Section */}
          <section className="pg-block" id="spinner" ref={sectionRefs.spinner}>
            <h2>Submit Spinner</h2>
            <div className="pg-card" style={{ padding: '20px' }}>
              <form onSubmit={handleFormSubmit} style={{ maxWidth: '400px' }}>
                <div className="form-group" style={{ marginBottom: '15px' }}>
                  <label className="form-label" htmlFor="pg-title">Document Title</label>
                  <input type="text" id="pg-title" className="form-control" placeholder="Gentelella v4 React Migration" required disabled={isSubmitting} />
                </div>
                <button type="submit" className="btn btn-primary" disabled={isSubmitting} style={{ height: '38px' }}>
                  {isSubmitting && <span className="btn-spinner" style={{ marginRight: '8px' }}></span>}
                  <span>{submitText}</span>
                </button>
              </form>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
