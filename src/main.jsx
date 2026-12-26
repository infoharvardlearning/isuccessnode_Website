import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import ErrorBoundary from './components/ErrorBoundary';
import './index.css';

console.log('[main.jsx] Script execution started');

const rootElement = document.getElementById('root');
if (!rootElement) {
  console.error('[main.jsx] FATAL: #root element not found in DOM');
} else {
  try {
    const root = ReactDOM.createRoot(rootElement);
    root.render(
      <ErrorBoundary>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ErrorBoundary>
    );
    console.log('[main.jsx] ReactDOM.createRoot render triggered successfully');
  } catch (err) {
    console.error('[main.jsx] Fatal render exception:', err);
    rootElement.innerHTML = `
      <div style="padding: 30px; font-family: sans-serif; background: #ffffff; color: #dc2626; border-radius: 12px; margin: 30px auto; max-width: 600px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
        <h3>Fatal Render Error</h3>
        <p>${err?.message || String(err)}</p>
        <pre style="background: #f8f8f8; padding: 10px; font-size: 12px; overflow: auto;">${err?.stack || ''}</pre>
      </div>
    `;
  }
}


