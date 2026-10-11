import React, { useEffect, useState } from 'react';
import { NAV } from '../v4/shell-render.js';
import { showModal } from '../v4/modal.js';
import { showToast } from '../v4/toast.js';

const INITIAL_NOTIFICATIONS = [
  { kind: 'info',  from: 'Stripe',  text: 'Payment of $499.00 received', time: '2m', unread: true },
  { kind: 'task',  from: 'GitHub',  text: 'PR #248 ready for review',     time: '14m', unread: true },
  { kind: 'alert', from: 'Linear',  text: 'GEN-128 marked as urgent',     time: '1h', unread: true },
  { kind: 'info',  from: 'Vercel',  text: 'Deployment succeeded in 28s',  time: '3h', unread: false },
  { kind: 'info',  from: 'Notion',  text: 'You were mentioned in Q2 OKRs', time: 'Yesterday', unread: false }
];

const INITIAL_MESSAGES = [
  { from: 'Sarah K.',   text: 'Can you take a look at the design?', initials: 'SK', color: 'var(--primary)',  time: '4m', unread: true },
  { from: 'Michael R.', text: 'Lunch tomorrow at noon?',            initials: 'MR', color: 'var(--blue)',     time: '32m', unread: true },
  { from: 'Emily W.',   text: 'Sprint retro notes posted',          initials: 'EW', color: 'var(--purple)',   time: '2h', unread: false },
  { from: 'Diego R.',   text: 'Customer feedback summary ready',    initials: 'DR', color: 'var(--yellow)',   time: 'Mon', unread: false }
];

export default function Topbar() {
  const [isDark, setIsDark] = useState(() => document.documentElement.getAttribute('data-theme') === 'dark');

  // Interactive header dropdown lists states
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [activePanel, setActivePanel] = useState(null); // 'notifications' | 'messages' | null

  const unreadNotificationsCount = notifications.filter(n => n.unread).length;
  const unreadMessagesCount = messages.filter(m => m.unread).length;



  // Click outside detection to close dropdowns
  useEffect(() => {
    if (!activePanel) return;

    const handleOutsideClick = (e) => {
      if (!e.target.closest('.tb-notifications-wrapper') && !e.target.closest('.tb-messages-wrapper')) {
        setActivePanel(null);
      }
    };

    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, [activePanel]);

  const toggleTheme = () => {
    const nextTheme = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
    setIsDark(!isDark);

    const event = new CustomEvent('theme-changed', { detail: nextTheme });
    window.dispatchEvent(event);
  };

  const toggleSidebar = () => {
    const isExpanded = document.body.classList.contains('sidebar-open');
    if (isExpanded) {
      document.body.classList.remove('sidebar-open');
    } else {
      document.body.classList.add('sidebar-open');
    }
  };

  const togglePanel = (panelName) => {
    setActivePanel(prev => prev === panelName ? null : panelName);
  };

  const markAllNotificationsRead = (e) => {
    e.stopPropagation();
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    showToast('All notifications marked read', { variant: 'success' });
  };

  const handleNotificationClick = (n, idx) => {
    setActivePanel(null);
    setNotifications(prev => {
      const copy = [...prev];
      copy[idx] = { ...copy[idx], unread: false };
      return copy;
    });

    showModal({
      title: n.from,
      size: 'sm',
      body: `
        <div style="display:flex;gap:12px;align-items:flex-start;margin-bottom:14px">
          <div style="width:36px;height:36px;border-radius:8px;background:var(--${n.kind === 'alert' ? 'red' : n.kind === 'task' ? 'green' : 'blue'}-lt);color:var(--${n.kind === 'alert' ? 'red' : n.kind === 'task' ? 'green' : 'blue'});display:flex;align-items:center;justify-content:center;flex-shrink:0">
            ${n.kind === 'alert' ? '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 1l7 13H1L8 1z"/><path d="M8 6v4"/></svg>'
              : n.kind === 'task' ? '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 8l3 3 7-7"/></svg>'
              : '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6"/><path d="M8 5v3M8 11h.01"/></svg>'}
          </div>
          <div style="flex:1;min-width:0">
            <div style="font-size:13.5px;color:var(--text);line-height:1.5;margin-bottom:6px">${n.text}</div>
            <div style="font-size:11.5px;color:var(--text-muted)">${n.time}</div>
          </div>
        </div>
      `,
      actions: [
        { label: 'Dismiss', variant: 'ghost' },
        { label: 'View all', variant: 'outline', action: () => { window.location.href = 'notifications.html'; } }
      ]
    });
  };

  const handleMessageClick = (m, idx) => {
    setActivePanel(null);
    setMessages(prev => {
      const copy = [...prev];
      copy[idx] = { ...copy[idx], unread: false };
      return copy;
    });

    showModal({
      title: m.from,
      size: 'md',
      body: `
        <div style="display:flex;gap:12px;align-items:center;margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid var(--border-color-light)">
          <div style="width:38px;height:38px;border-radius:50%;background:${m.color};color:white;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:13px">${m.initials}</div>
          <div style="flex:1">
            <div style="font-size:13.5px;font-weight:600;color:var(--text)">${m.from}</div>
            <div style="font-size:11.5px;color:var(--text-muted)">${m.time}</div>
          </div>
        </div>
        <div style="font-size:13.5px;color:var(--text);line-height:1.6;margin-bottom:16px">${m.text}</div>
        <textarea class="form-control" rows="3" placeholder="Type a reply…" style="margin-bottom:0"></textarea>
      `,
      actions: [
        { label: 'Cancel', variant: 'ghost' },
        { label: 'Open in inbox', variant: 'outline', action: () => { window.location.href = 'inbox.html'; } },
        { label: 'Send reply', variant: 'primary', action: () => showToast('Reply sent', { variant: 'success' }) }
      ]
    });
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button 
          className="sidebar-toggle" 
          type="button" 
          aria-label="Open menu" 
          onClick={toggleSidebar}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
      </div>
      
      <div className="search-box">
        <svg className="s-icon" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <circle cx="7" cy="7" r="5"/>
          <path d="M11 11l3.5 3.5"/>
        </svg>
        <input 
          type="text" 
          placeholder="Search pages or run a command…" 
          aria-label="Open command palette"
        />
        <kbd>⌘K</kbd>
      </div>
      
      <div className="topbar-right">
        <a 
          className="tb-btn tb-docs" 
          href="https://gentelella.colorlib.com/docs/" 
          target="_blank" 
          rel="_blank" 
          title="Documentation"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <path d="M4 4h11a4 4 0 014 4v13H8a4 4 0 01-4-4V4z"/>
            <path d="M4 17a4 4 0 014-4h11"/>
          </svg>
          <span>Docs</span>
        </a>
        
        <button 
          className="tb-btn theme-toggle" 
          type="button" 
          title="Toggle theme" 
          aria-label="Toggle theme" 
          aria-pressed={isDark ? 'true' : 'false'}
          onClick={toggleTheme}
        >
          <svg className="theme-icon-light" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <circle cx="12" cy="12" r="4"/>
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
          </svg>
          <svg className="theme-icon-dark" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
        </button>
        
        {/* Interactive Notifications Bell */}
        <div className="tb-notifications-wrapper" style={{ position: 'relative' }}>
          <button 
            className="tb-btn tb-notifications" 
            type="button" 
            title="Notifications" 
            aria-label="Notifications" 
            onClick={() => togglePanel('notifications')}
            style={{ position: 'relative' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path d="M12 3a6 6 0 00-6 6c0 6-3 7-3 7h18s-3-1-3-7a6 6 0 00-6-6z"/>
              <path d="M10.5 21a1.5 1.5 0 003 0"/>
            </svg>
            {unreadNotificationsCount > 0 && <span className="dot" style={{ display: 'block' }}></span>}
          </button>

          {activePanel === 'notifications' && (
            <div className="menu-popover menu-panel" style={{ position: 'absolute', top: 'calc(100% + 8px)', right: 0, zIndex: 1100 }}>
              <div className="panel-content">
                <div className="panel-header">
                  <span className="panel-title">Notifications</span>
                  {unreadNotificationsCount > 0 && <span className="panel-badge">{unreadNotificationsCount} new</span>}
                  <button type="button" className="panel-action" onClick={markAllNotificationsRead}>Mark all read</button>
                </div>
                <div className="panel-list">
                  {notifications.map((n, i) => (
                    <button 
                      type="button" 
                      className={`panel-row${n.unread ? ' unread' : ''}`} 
                      key={i}
                      onClick={() => handleNotificationClick(n, i)}
                    >
                      <span className={`panel-icon panel-icon-${n.kind}`} aria-hidden="true">
                        {n.kind === 'alert' ? (
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 1l7 13H1L8 1z"/><path d="M8 6v4"/><circle cx="8" cy="12" r="0.5"/></svg>
                        ) : n.kind === 'task' ? (
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 8l3 3 7-7"/></svg>
                        ) : (
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6"/><path d="M8 5v3M8 11h.01"/></svg>
                        )}
                      </span>
                      <span className="panel-body">
                        <span className="panel-from">{n.from}</span>
                        <span className="panel-text">{n.text}</span>
                      </span>
                      <span className="panel-time">{n.time}</span>
                    </button>
                  ))}
                </div>
                <div className="panel-footer">
                  <a href="notifications.html" className="panel-link" onClick={() => setActivePanel(null)}>View all notifications</a>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Interactive Mail Messages Dropdown */}
        <div className="tb-messages-wrapper" style={{ position: 'relative' }}>
          <button 
            className="tb-btn tb-messages" 
            type="button" 
            title="Messages" 
            aria-label="Messages" 
            onClick={() => togglePanel('messages')}
            style={{ position: 'relative' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="3"/>
              <path d="M2 7l10 6 10-6"/>
            </svg>
            {unreadMessagesCount > 0 && (
              <span 
                className="dot" 
                style={{ 
                  display: 'block', 
                  position: 'absolute', 
                  top: '5px', 
                  right: '5px', 
                  width: '7px', 
                  height: '7px', 
                  background: 'var(--red)', 
                  borderRadius: '50%' 
                }}
              ></span>
            )}
          </button>

          {activePanel === 'messages' && (
            <div className="menu-popover menu-panel" style={{ position: 'absolute', top: 'calc(100% + 8px)', right: 0, zIndex: 1100 }}>
              <div className="panel-content">
                <div className="panel-header">
                  <span className="panel-title">Messages</span>
                  {unreadMessagesCount > 0 && <span className="panel-badge">{unreadMessagesCount} new</span>}
                  <a href="inbox.html" className="panel-action" onClick={() => setActivePanel(null)}>Open inbox</a>
                </div>
                <div className="panel-list">
                  {messages.map((m, i) => (
                    <button 
                      type="button" 
                      className={`panel-row${m.unread ? ' unread' : ''}`} 
                      key={i}
                      onClick={() => handleMessageClick(m, i)}
                    >
                      <span className="panel-avatar" style={{ background: m.color, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                        {m.initials}
                      </span>
                      <span className="panel-body">
                        <span className="panel-from">{m.from}</span>
                        <span className="panel-text">{m.text}</span>
                      </span>
                      <span className="panel-time">{m.time}</span>
                    </button>
                  ))}
                </div>
                <div className="panel-footer">
                  <a href="inbox.html" className="panel-link" onClick={() => setActivePanel(null)}>View all messages</a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
