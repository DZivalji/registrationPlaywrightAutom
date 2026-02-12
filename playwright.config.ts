import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

 
  fullyParallel: true,

 
  retries: process.env.CI ? 1 : 0,

  
  workers: process.env.CI ? 2 : 2,


  reporter: [
    ['html', { open: 'never' }],
    ['list']
  ],

  
  use: {
    baseURL: 'https://qa-test-web-app.vercel.app',

    headless: true,

    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',

    actionTimeout: 10000,
    navigationTimeout: 30000
  },

 
  projects: [
    {
      name: 'Chromium',
      use: { ...devices['Desktop Chrome'] }
    },
    {
      name: 'Firefox',
      use: { ...devices['Desktop Firefox'] }
    },
    {
      name: 'WebKit',
      use: { ...devices['Desktop Safari'] }
    }
  ]
});