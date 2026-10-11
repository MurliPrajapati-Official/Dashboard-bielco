import React, { useState, useEffect, useRef } from 'react';

// Glob all legacy HTML files in legacy-html/ as raw strings
const htmlModules = import.meta.glob('../../legacy-html/*.html', { query: '?raw', import: 'default' });

export default function LegacyPage({ pageName }) {
  const [htmlContent, setHtmlContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Keep a reference to the raw HTML string so we can parse scripts from it
  const rawHtmlRef = useRef('');
  // Track appended script elements for cleanup
  const activeScriptsRef = useRef([]);

  // Cleanup helper for dynamic script tags
  const cleanupScripts = () => {
    if (activeScriptsRef.current.length > 0) {
      activeScriptsRef.current.forEach((scriptEl) => {
        if (scriptEl && scriptEl.parentNode) {
          scriptEl.parentNode.removeChild(scriptEl);
        }
      });
      activeScriptsRef.current = [];
    }
  };

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    cleanupScripts();

    // Normalize name (e.g. general_elements.html or just general_elements)
    const normalizedName = pageName.endsWith('.html') ? pageName : `${pageName}.html`;
    const moduleKey = `../../legacy-html/${normalizedName}`;
    const loader = htmlModules[moduleKey];

    if (!loader) {
      setError(`Page "${normalizedName}" is not found in legacy-html folder.`);
      setLoading(false);
      return;
    }

    loader()
      .then((content) => {
        if (!active) return;

        rawHtmlRef.current = content;

        // Parse HTML to extract page content and header details
        const parser = new DOMParser();
        const doc = parser.parseFromString(content, 'text/html');

        // Update Document Title
        const pageTitle = doc.querySelector('title')?.textContent;
        if (pageTitle) {
          document.title = pageTitle;
        }

        // Check if page has data-shell="admin" on the body
        const bodyEl = doc.querySelector('body');
        const hasShell = bodyEl?.getAttribute('data-shell') === 'admin';

        let extractedHtml = '';
        if (hasShell) {
          // Inside layout, extract everything within the page-wrapper (or fallback to main container)
          const wrapper = doc.querySelector('.page-wrapper');
          if (wrapper) {
            extractedHtml = wrapper.outerHTML;
          } else {
            const main = doc.querySelector('main');
            extractedHtml = main ? main.innerHTML : doc.body.innerHTML;
          }
        } else {
          // Bypasses layout, extract entire body contents
          extractedHtml = doc.body.innerHTML;
        }

        setHtmlContent(extractedHtml);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message);
        setLoading(false);
      });

    return () => {
      active = false;
      cleanupScripts();
    };
  }, [pageName]);

  // Execute scripts and hydrate javascript elements after mounting HTML
  useEffect(() => {
    if (loading || error || !htmlContent || !rawHtmlRef.current) return;

    // 1. First run the standard page hydration bundles
    Promise.all([
      import('../v4/charts.js'),
      import('../v4/tables.js'),
      import('../v4/command-palette.js'),
      import('../v4/page-actions.js'),
      import('../v4/inbox.js'),
      import('../v4/calendar.js'),
      import('../v4/settings.js'),
      import('../v4/form-controls.js'),
      import('../v4/kanban.js'),
      import('../v4/file-manager.js'),
      import('../v4/product-images.js'),
      import('../v4/product-mockups.js')
    ])
      .then(([
        charts, tables, cp, pa, inbox, calendar, settings, form, kanban, fm, img, mock
      ]) => {
        // Execute dynamic initialization handlers
        charts.initCharts();
        tables.initTables();
        cp.initCommandPalette();
        pa.initPageActions();

        // Safe element-presence checks
        if (document.getElementById('inbox-root') && inbox.initInbox) {
          inbox.initInbox();
        }
        if (document.querySelector('.calendar-grid') && calendar.initCalendar) {
          calendar.initCalendar();
        }
        if (document.querySelector('.settings-content') && settings.initSettings) {
          settings.initSettings();
        }
        if (document.querySelector('[data-date-range], [data-rich-text], [data-multi-select]') && form.initFormControls) {
          form.initFormControls();
        }
        if (document.getElementById('kanban-board') && kanban.initKanban) {
          kanban.initKanban();
        }
        if (document.getElementById('file-manager-root') && fm.initFileManager) {
          fm.initFileManager();
        }
        if (document.querySelector('.product-gallery') && img.initProductImages) {
          img.initProductImages();
        }
        if (document.querySelector('.product-mockup') && mock.initProductMockups) {
          mock.initProductMockups();
        }
      })
      .then(() => {
        // 2. Parse and execute the inline scripts contained in the legacy HTML
        const parser = new DOMParser();
        const doc = parser.parseFromString(rawHtmlRef.current, 'text/html');
        const scriptEls = doc.querySelectorAll('script');

        scriptEls.forEach((scriptEl) => {
          // Skip the main entry point to avoid double mounting
          if (scriptEl.src && (scriptEl.src.includes('main-v4.js') || scriptEl.src.includes('main.js'))) return;

          const newScript = document.createElement('script');

          // Copy all attributes
          for (const attr of scriptEl.attributes) {
            newScript.setAttribute(attr.name, attr.value);
          }

          // Copy content
          newScript.textContent = scriptEl.textContent;

          // Push to active scripts tracking for cleanup
          activeScriptsRef.current.push(newScript);

          // Append to document to execute immediately
          document.body.appendChild(newScript);
        });
      })
      .catch((err) => {
        // Safe console ignore inside Terse build
      });

    return () => {
      cleanupScripts();
    };
  }, [htmlContent, loading, error]);

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 200px)' }}>
        <span className="btn-spinner" style={{ width: '36px', height: '36px' }}></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-page" style={{ minHeight: 'calc(100vh - 120px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="error-content" style={{ maxWidth: '500px' }}>
          <div className="status-page-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 8v4M12 16h.01"/>
            </svg>
          </div>
          <div className="error-title">Page Error</div>
          <div className="error-message">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
  );
}
