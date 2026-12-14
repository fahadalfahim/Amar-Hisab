import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles.css';
import './clay-theme.css';
import './glass-accents.css';

// Capture Chrome/Edge/Android PWA install prompt immediately before React loading screens mount.
declare global {
  interface Window {
    __ahDeferredInstallPrompt?: (Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }) | null;
  }
}
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  window.__ahDeferredInstallPrompt = e as Window['__ahDeferredInstallPrompt'];
  window.dispatchEvent(new Event('ah-install-ready'));
});
window.addEventListener('appinstalled', () => {
  window.__ahDeferredInstallPrompt = null;
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
