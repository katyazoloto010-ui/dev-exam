const { defineConfig } = require('@playwright/test');
const port = process.env.PORT || 8080;
module.exports = defineConfig({
  testDir: './tests', timeout: 30000, workers: 1,
  use: {
    baseURL: `http://127.0.0.1:${port}`, viewport: { width: 1440, height: 1000 },
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined }
  },
  webServer: { command: 'node server.cjs', url: `http://127.0.0.1:${port}`, reuseExistingServer: true }
});
