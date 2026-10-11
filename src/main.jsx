import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './scss/v4/main.scss';
import { setupDelegatedListeners } from './v4/delegated-listeners.js';

// Setup global event delegation for vanilla components (switches, tabs, etc)
setupDelegatedListeners();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
