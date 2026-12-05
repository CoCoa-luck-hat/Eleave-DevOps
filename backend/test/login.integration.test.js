// Integration Test: ยิง HTTP เข้า Express app จริง → Router → Validator → MySQL จริง
// ต้องมีฐานข้อมูลที่ seed ด้วย ELeave.sql แล้ว (ใน CI ใช้ services: mysql)
// ตัวแปรที่ต้องตั้ง: DB_HOST, DB_PORT, DB_USERNAME, DB_PASSWORD, DB_NAME, TOKEN_KEY
import { describe, it, expect, afterAll } from "vitest";
import { createRequire } from "module";
import request from "supertest";

const require = createRequire(import.meta.url);
const app = require("../index.js");
const { pool } = require("../Database/connectMysql.js");

describe("Integration: POST /api/login", () => {
  afterAll(async () => {
    await pool.end();
  });

  it("login ด้วยบัญชี admin ที่ถูกต้อง ต้องได้ 200 และได้ token", async () => {
    const res = await request(app)
      .post("/api/login")
      .send({ email: "admin@gmail.com", password: "12345678" });

    expect(res.status).toBe(200);
    expect(res.body.token).toBeTypeOf("string");
    expect(res.body.user.role).toBe("admin");
  });
});
