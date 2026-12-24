import { test as base } from '@playwright/test';

// Test-specific page routes can still inspect event payloads. Every other
// browser visit is intercepted here so release checks never write reader traffic.
export const test = base.extend<{ analyticsIsolation: void }>({
  analyticsIsolation: [async ({ context }, use) => {
    await context.route('**/rest/v1/authorgaurav_analytics_events*', route => route.fulfill({ status: 201, body: '' }));
    await use();
  }, { auto: true }],
});
export { expect, type Page } from '@playwright/test';
