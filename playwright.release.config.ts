import { defineConfig } from '@playwright/test';
import base from './playwright.config';

// Exercise the normal production event code with the shared test fixture
// intercepting writes, separate from the visible design preview on port 5182.
export default defineConfig({
  ...base,
  workers: 3,
  use: { ...base.use, baseURL: 'http://127.0.0.1:5184' },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 5184 --strictPort',
    url: 'http://127.0.0.1:5184',
    reuseExistingServer: false,
    timeout: 30000,
    env: { VITE_DISABLE_ANALYTICS: 'false' },
  },
});
