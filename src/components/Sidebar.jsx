import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV, ICONS } from '../v4/shell-render.js';
import { showModal } from '../v4/modal.js';
import { showToast } from '../v4/toast.js';

const CHEVRON_SVG = `
  <svg class="nav-chev" width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
    <path d="M6 4l4 4-4 4"/>
  </svg>
`;

export default function Sidebar() {
  const location = useLocation();
  const currentPath = location.pathname.substring(1) || 'index.html';

  const [menuOpen, setMenuOpen] = useState(false);

  // Helper to find active page's key and its parent if any
  let activeKey = 'dashboard';
  let activeParentText = '';

  NAV.forEach((group) => {
    group.items.forEach((item) => {
      if (item.children) {
        item.children.forEach((child) => {
          if (child.href === currentPath) {
            activeKey = child.key;
            activeParentText = item.text;
          }
        });
      } else {
        if (item.href === currentPath) {
          activeKey = item.key;
        }
      }
    });
  });

  // Track expanded submenus
  const [expanded, setExpanded] = useState(() => {
    const initial = {};
    NAV.forEach((group) => {
      group.items.forEach((item) => {
        if (item.children) {
          const hasActiveChild = item.children.some((c) => c.href === currentPath);
          if (hasActiveChild) {
            initial[item.text] = true;
          }
        }
      });
    });
    return initial;
  });

  // Click outside to close user profile dropdown
  useEffect(() => {
    if (!menuOpen) return;

    const handleOutsideClick = (e) => {
      if (!e.target.closest('.sidebar-user')) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, [menuOpen]);

  const toggleSubmenu = (text) => {
    setExpanded((prev) => ({
      ...prev,
      [text]: !prev[text],
    }));
  };

  const openShortcutsModal = () => {
    const row = (k, label) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border-color-light);font-size:13px"><span style="color:var(--text)">${label}</span><span>${k.split('+').map((key) => `<kbd style="font-family:var(--font);font-size:11px;background:var(--bg-surface-secondary);border:1px solid var(--border-color);border-radius:3px;padding:2px 6px;margin-left:3px">${key}</kbd>`).join('')}</span></div>`;
    showModal({
      title: 'Keyboard shortcuts',
      size: 'md',
      body: `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0 24px">
          <div>
            <div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;color:var(--text-muted);margin:4px 0 6px">Global</div>
            ${row('⌘+K', 'Open command palette')}
            ${row('Esc', 'Close modal')}
            <div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;color:var(--text-muted);margin:14px 0 6px">Navigation</div>
            ${row('G then D', 'Go to dashboard')}
            ${row('G then I', 'Go to inbox')}
            ${row('G then K', 'Go to work board')}
          </div>
          <div>
            <div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;color:var(--text-muted);margin:4px 0 6px">Inbox</div>
            ${row('J', 'Next message')}
            ${row('K', 'Previous message')}
            ${row('R', 'Reply')}
            ${row('S', 'Star message')}
            ${row('#', 'Move to trash')}
            ${row('C', 'Compose new')}
          </div>
        </div>
      `
    });
  };

  const handleSignOut = () => {
    setMenuOpen(false);
    showToast('Signed out', { variant: 'success' });
    setTimeout(() => { window.location.href = 'login.html'; }, 600);
  };

  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <div className="sidebar-brand">
        <div className="brand-icon">G</div>
        <div className="brand-name">Gentelella <small>v4</small></div>
      </div>
      
      <nav className="sidebar-nav">
        {NAV.map((group) => (
          <div className="nav-group" key={group.label}>
            <div className="nav-label">{group.label}</div>
            {group.items.map((item) => {
              if (item.children) {
                const isOpen = !!expanded[item.text];
                const hasActiveChild = item.children.some((c) => c.href === currentPath);
                
                return (
                  <div 
                    className={`nav-tree ${isOpen ? 'open' : ''} ${hasActiveChild ? 'has-active' : ''}`} 
                    key={item.text}
                  >
                    <button 
                      type="button" 
                      className="nav-link nav-toggle" 
                      aria-expanded={isOpen ? 'true' : 'false'}
                      onClick={() => toggleSubmenu(item.text)}
                    >
                      <span dangerouslySetInnerHTML={{ __html: ICONS[item.icon] || '' }} />
                      <span className="nav-text">{item.text}</span>
                      {item.badge && (
                        <span className={`badge ${item.badge.cls}`}>{item.badge.text}</span>
                      )}
                      <span dangerouslySetInnerHTML={{ __html: CHEVRON_SVG }} />
                    </button>
                    <div className="nav-sub">
                      <div className="nav-sub-inner">
                        {item.children.map((child) => {
                          const isActive = child.href === currentPath;
                          return (
                            <Link 
                              key={child.key}
                              className={`nav-sublink ${isActive ? 'active' : ''}`}
                              to={`/${child.href}`}
                              aria-current={isActive ? 'page' : undefined}
                            >
                              {child.text}
                              {child.badge && (
                                <span className={`badge ${child.badge.cls}`}>{child.badge.text}</span>
                              )}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              }

              const isActive = item.href === currentPath;
              return (
                <Link 
                  key={item.key}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  to={`/${item.href}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span dangerouslySetInnerHTML={{ __html: ICONS[item.icon] || '' }} />
                  <span className="nav-text">{item.text}</span>
                  {item.badge && (
                    <span className={`badge ${item.badge.cls}`}>{item.badge.text}</span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
      
      <div className="sidebar-footer">
        <div className="sidebar-user" style={{ position: 'relative' }} onClick={() => setMenuOpen(prev => !prev)}>
          <div className="avatar">A<span className="online"></span></div>
          <div className="sidebar-user-info">
            <div className="name">Aigars Silkalns</div>
            <div className="role">Admin</div>
          </div>
          <button className="more-btn" aria-label="More options" type="button" onClick={(e) => { e.stopPropagation(); setMenuOpen(prev => !prev); }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
              <circle cx="8" cy="3" r="1.2"/>
              <circle cx="8" cy="8" r="1.2"/>
              <circle cx="8" cy="13" r="1.2"/>
            </svg>
          </button>

          {menuOpen && (
            <div className="menu-popover" style={{ position: 'absolute', bottom: 'calc(100% + 8px)', right: '12px', zIndex: 1100, minWidth: '180px', padding: '4px' }} onClick={(e) => e.stopPropagation()}>
              <button type="button" className="menu-item" onClick={() => { setMenuOpen(false); window.location.href = 'profile.html'; }}>Profile</button>
              <button type="button" className="menu-item" onClick={() => { setMenuOpen(false); window.location.href = 'settings.html'; }}>Account settings</button>
              <button type="button" className="menu-item" onClick={() => { setMenuOpen(false); window.location.href = 'theme.html'; }}>Theme generator</button>
              <button type="button" className="menu-item" onClick={() => { setMenuOpen(false); openShortcutsModal(); }}>Keyboard shortcuts</button>
              <div className="menu-separator"></div>
              <button type="button" className="menu-item" onClick={() => { setMenuOpen(false); window.location.href = 'faq.html'; }}>Help & support</button>
              <button type="button" className="menu-item" onClick={() => { setMenuOpen(false); window.location.href = 'lock_screen.html'; }}>Lock screen</button>
              <button type="button" className="menu-item" style={{ color: 'var(--red)' }} onClick={handleSignOut}>Sign out</button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
