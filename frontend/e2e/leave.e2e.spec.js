// E2E Test ตามเกณฑ์การแข่งขัน (E2E-001, E2E-002)
// ใช้บัญชี seed จาก ELeave.sql: user@gmail.com / 12345678 (role: employee)
import { test, expect } from '@playwright/test'

const USER = { email: 'user@gmail.com', password: '12345678' }

async function login(page) {
  await page.goto('/login') // 1. เปิดหน้า Login
  await page.getByPlaceholder('name@example.com').fill(USER.email) // 2. กรอก username
  await page.getByPlaceholder('กรอกรหัสผ่านของคุณ').fill(USER.password) //    และ password
  await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click() // 3. กดปุ่ม Login
}

test('E2E-001: ผู้ใช้เข้าสู่ระบบสำเร็จ', async ({ page }) => {
  await login(page)

  // 4. ระบบพาไปหน้า Dashboard
  await expect(page).toHaveURL(/\/user$/)
  await expect(page.getByText('เข้าสู่ระบบสำเร็จ')).toBeVisible()
})

test('E2E-002: ผู้ใช้ส่งข้อมูลสำเร็จ', async ({ page }) => {
  // 1. Login เข้าระบบ
  await login(page)
  await expect(page).toHaveURL(/\/user$/)

  // 2. เปิดหน้าเพิ่มข้อมูล (สร้างใบลา)
  await page.goto('/user/create-leave')
  await expect(page.getByRole('heading', { name: 'สร้างใบลา' })).toBeVisible()

  // 3. กรอกข้อมูลในฟอร์ม
  const select = page.locator('select')
  await expect(select.locator('option')).not.toHaveCount(1) // รอให้โหลดประเภทการลาจาก API
  await select.selectOption({ index: 1 })
  const dates = page.locator('input[type="date"]')
  await dates.nth(0).fill('2027-01-10')
  await dates.nth(1).fill('2027-01-10')
  await page.getByPlaceholder('ระบุเหตุผลในการขอลา').fill(`E2E test ${Date.now()}`)

  // 4. กดปุ่มบันทึก
  await page.getByRole('button', { name: 'ยื่นใบลา' }).click()

  // 5. ระบบแสดงข้อความสำเร็จ และกลับไปหน้า Dashboard
  await expect(page.getByText('สร้างใบลาสำเร็จ')).toBeVisible()
  await expect(page).toHaveURL(/\/user$/)
})
