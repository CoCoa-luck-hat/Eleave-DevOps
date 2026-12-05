// Playwright E2E config — ทดสอบระบบทั้งหมดที่รันอยู่จริง (frontend + backend + MySQL)
// ต้องรันสแตคก่อน: docker compose up -d --build  (frontend อยู่ที่ http://localhost)
// เปลี่ยน URL ได้ด้วยตัวแปร E2E_BASE_URL เช่น E2E_BASE_URL=http://192.168.10.30
import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.E2E_BASE_URL || 'http://localhost',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
})
