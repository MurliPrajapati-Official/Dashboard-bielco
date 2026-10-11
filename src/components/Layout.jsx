import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import Footer from './Footer';
import { initCommandPalette } from '../v4/command-palette.js';
import { initPageActions } from '../v4/page-actions.js';

export default function Layout({ children }) {
  useEffect(() => {
    // Initialize global UI behaviors when layout mounts
    // (fuzzy-search palette ⌘K, theme toggler sync, action bindings)
    initCommandPalette();
    initPageActions();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Sidebar />
      <Topbar />
      <main id="main-content" tabIndex="-1" className="main">
        {children || <Outlet />}
        <Footer />
      </main>
    </>
  );
}
