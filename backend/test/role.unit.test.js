// Unit Test: ทดสอบ middleware allowOnlyAdmin แยกเดี่ยวๆ (ไม่ต้องใช้ฐานข้อมูล/เซิร์ฟเวอร์)
import { describe, it, expect, vi } from "vitest";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const { allowOnlyAdmin } = require("../Controllers/Role.js");

function mockRes() {
  const res = {};
  res.status = vi.fn(() => res);
  res.json = vi.fn(() => res);
  return res;
}

describe("Unit: allowOnlyAdmin", () => {
  it("ผู้ใช้ role employee ต้องถูกปฏิเสธด้วย 403", () => {
    const req = { user: { role: "employee" } };
    const res = mockRes();
    const next = vi.fn();

    allowOnlyAdmin(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(next).not.toHaveBeenCalled();
  });

  it("ผู้ใช้ role admin ต้องผ่านไปยัง next()", () => {
    const req = { user: { role: "admin" } };
    const res = mockRes();
    const next = vi.fn();

    allowOnlyAdmin(req, res, next);

    expect(next).toHaveBeenCalledOnce();
    expect(res.status).not.toHaveBeenCalled();
  });
});
