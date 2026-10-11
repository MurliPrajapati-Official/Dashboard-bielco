import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import Layout from './components/Layout';
import LegacyPage from './components/LegacyPage';
import Dashboard from './pages/Dashboard';
import Playground from './pages/Playground';
import Login from './pages/Login';
import Calendar from './pages/Calendar';

// List of pages that do not use the admin shell layout
const STANDALONE_PAGES = [
  'login.html',
  'register.html',
  'forgot_password.html',
  'verify_2fa.html',
  'lock_screen.html',
  'coming_soon.html',
  'maintenance.html',
  'offline.html',
  'page_403.html',
  'page_404.html',
  'page_500.html'
];

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Redirect */}
        <Route path="/" element={<Navigate to="/index.html" replace />} />

        {/* 1. Standalone pages (Bypass Layout Shell completely) */}
        <Route path="/login.html" element={<Login />} />
        {STANDALONE_PAGES.map((page) => (
          page !== 'login.html' && (
            <Route key={page} path={`/${page}`} element={<LegacyPageWrapper pageName={page} />} />
          )
        ))}

        {/* 2. Shell-wrapped pages (Layout stays mounted, preventing scroll/state resets) */}
        <Route element={<Layout />}>
          {/* Native React Pages */}
          <Route path="/index.html" element={<Dashboard />} />
          <Route path="/playground.html" element={<Playground />} />
          <Route path="/calendar.html" element={<Calendar />} />
          
          {/* Dynamic Legacy Pages (mounted inside persistent Layout shell) */}
          <Route path="/:pageName" element={<LegacyPageWrapper />} />
        </Route>

        {/* Global Fallback */}
        <Route path="*" element={<Navigate to="/index.html" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

// Simple wrapper to parse parameters and forward to LegacyPage
function LegacyPageWrapper({ pageName }) {
  const params = useParams();
  const nameToLoad = pageName || params.pageName || 'index.html';
  return <LegacyPage pageName={nameToLoad} />;
}
