import { defineConfig } from '@playwright/test';
import base from './playwright.config';
// Use an isolated server for the analytics contract test; its endpoint is mocked.
const analyticsContract = process.env.PHASE2_ANALYTICS_CONTRACT === 'true';
const port = analyticsContract ? 5183 : 5182;
export default defineConfig({
  ...base,
  workers: 3,
  use: { ...base.use, baseURL: `http://127.0.0.1:${port}` },
  grep: analyticsContract ? /four mood paths retain book discovery and analytics|campaign and book attribution survive discovery/ : undefined,
  grepInvert: analyticsContract ? undefined : /four mood paths retain book discovery and analytics|campaign and book attribution survive discovery/,
  webServer: {
    command: `npm run dev -- --host 127.0.0.1 --port ${port} --strictPort`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: !analyticsContract,
    timeout: 30000,
    env: { VITE_DISABLE_ANALYTICS: analyticsContract ? 'false' : 'true' },
  },
});
