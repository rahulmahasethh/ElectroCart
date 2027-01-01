import fs from "node:fs/promises";
import request from "supertest";
import app from "../src/app.js";
import { UPLOAD_ROOT } from "../src/config/paths.js";
import {
  resetDb,
  closeDb,
  loginAsAdmin,
  loginAsCustomer,
} from "./helpers/db.js";
import { PNG, TEXT, asPng } from "./helpers/files.js";

beforeEach(resetDb);
afterAll(async () => {
  await fs.rm(UPLOAD_ROOT, { recursive: true, force: true });
  await closeDb();
});

describe("profile & avatar routes", () => {
  test("requires authentication for /api/profile routes", async () => {
    const res = await request(app).put("/api/profile").send({ name: "Test" });
    expect(res.status).toBe(401);
  });

  test("customer can update their display name", async () => {
    const customer = await loginAsCustomer(app);
    const res = await customer.put("/api/profile").send({ name: "Sita Rai" });
    expect(res.status).toBe(200);
    expect(res.body.user.name).toBe("Sita Rai");
  });

  test("customer can replace avatar with valid PNG", async () => {
    const customer = await loginAsCustomer(app);
    const res = await customer
      .put("/api/profile/avatar")
      .attach("avatar", PNG, asPng);
    expect(res.status).toBe(200);
    expect(res.body.user.avatar_path).toMatch(/^avatars\/.+\.png$/);
  });

  test("rejects fake image on avatar upload", async () => {
    const customer = await loginAsCustomer(app);
    const res = await customer
      .put("/api/profile/avatar")
      .attach("avatar", TEXT, asPng);
    expect(res.status).toBe(400);
    expect(res.body.message).toBe(
      "File content does not match its declared image type"
    );
  });

  test("customer cannot delete mandatory avatar (400)", async () => {
    const customer = await loginAsCustomer(app);
    const res = await customer.delete("/api/profile/avatar");
    expect(res.status).toBe(400);
  });

  test("admin can upload and remove optional avatar", async () => {
    const admin = await loginAsAdmin(app);
    await admin
      .put("/api/profile/avatar")
      .attach("avatar", PNG, asPng)
      .expect(200);

    const del = await admin.delete("/api/profile/avatar");
    expect(del.status).toBe(200);
    expect(del.body.user.avatar_path).toBeNull();
  });

  test("customer can change password and log in with new password", async () => {
    const customer = await loginAsCustomer(app);
    const res = await customer.put("/api/profile/password").send({
      currentPassword: "Password123",
      newPassword: "NewPassword456",
    });
    expect(res.status).toBe(200);

    const loginRes = await request(app).post("/api/auth/login").send({
      email: "sita@example.com",
      password: "NewPassword456",
    });
    expect(loginRes.status).toBe(200);
  });
});
