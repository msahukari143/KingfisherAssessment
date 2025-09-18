import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './src/tests',
  retries: 0,
  reporter: [['html']], // html report is enough
  use: {
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    baseURL: 'https://rahulshettyacademy.com/seleniumPractise/',
  },
});
