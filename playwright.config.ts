import { defineConfig } from '@playwright/test';

export default defineConfig({
    timeout: 60000, // 60s per test
    expect: {
        timeout: 10000 // expect() wait time
    },
    use: {
        actionTimeout: 15000,
        navigationTimeout: 30000
    }
});
