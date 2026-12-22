import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

const root = document.getElementById('root');
if (!root) {
  throw new Error('Root element #root not found');
}

// In production the main stylesheet ships as a preload so it does not block
// first paint (see nonBlockingCss in vite.config.ts). Attach it and wait, so
// the first render is styled. In dev, Vite injects styles itself.
function loadMainStylesheet() {
  const preload = document.querySelector<HTMLLinkElement>('link[data-main-css]');
  if (!preload) return Promise.resolve();
  return new Promise<void>((resolve) => {
    const sheet = document.createElement('link');
    sheet.rel = 'stylesheet';
    sheet.href = preload.href;
    sheet.crossOrigin = preload.crossOrigin;
    sheet.onload = sheet.onerror = () => resolve();
    preload.after(sheet);
  });
}

async function bootstrap() {
  await loadMainStylesheet();

  createRoot(root!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

void bootstrap();
