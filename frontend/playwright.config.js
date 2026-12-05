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
    launchOptions: {
      slowMo: Number(process.env.SLOW_MO || 0), // ตั้ง SLOW_MO=1000 เพื่อให้วิ่งช้าลงตอนสาธิตกรรมการ
    },
    trace: 'retain-on-failure',
    screenshot: 'on',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
})
