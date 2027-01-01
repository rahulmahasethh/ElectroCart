import fs from "node:fs/promises";
import request from "supertest";
import app from "../src/app.js";
import { UPLOAD_ROOT } from "../src/config/paths.js";
import { resetDb, closeDb, pool } from "./helpers/db.js";
import { PNG, TEXT, asPng } from "./helpers/files.js";

const user = {
  name: "Rahul Mahaseth",
  email: "rahul.test@example.com",
  password: "Password123",
};

beforeEach(resetDb);
afterAll(async () => {
  await fs.rm(UPLOAD_ROOT, { recursive: true, force: true });
  await closeDb();
});

const registerWithAvatar = (overrides = {}, file = PNG, fileMeta = asPng) => {
  const data = {
    name: user.name,
    email: user.email,
    password: user.password,
    confirmPassword: user.password,
    acceptedTerms: "true",
    ...overrides,
  };
  let req = request(app).post("/api/auth/register");
  for (const [key, value] of Object.entries(data)) {
    if (value !== undefined) req = req.field(key, String(value));
  }
  if (file) {
    req = req.attach("avatar", file, fileMeta);
  }
  return req;
};

describe("POST /api/auth/register", () => {
  test("creates a customer with avatar and never returns password", async () => {
    const res = await registerWithAvatar();
    expect(res.status).toBe(201);
    expect(res.body.user).toMatchObject({
      name: user.name,
      email: user.email,
      role: "customer",
    });
    expect(res.body.user.avatar_path).toMatch(/^avatars\/.+\.png$/);
    expect(res.body.user).not.toHaveProperty("password");
    expect(res.body.user).not.toHaveProperty("password_hash");
  });

  test("stores a bcrypt hash password", async () => {
    await registerWithAvatar();
    const { rows } = await pool.query(
      "SELECT password_hash FROM users WHERE email = $1",
      [user.email]
    );
    expect(rows[0].password_hash).not.toBe(user.password);
    expect(rows[0].password_hash).toMatch(/^\$2[aby]\$10\$/);
  });

  test("rejects registration without a profile picture", async () => {
    const res = await registerWithAvatar({}, null);
    expect(res.status).toBe(400);
    expect(res.body.message).toBe(
      "Profile picture is required to create an account"
    );
  });

  test("rejects a disguised file whose content is not a valid PNG", async () => {
    const res = await registerWithAvatar({}, TEXT, asPng);
    expect(res.status).toBe(400);
    expect(res.body.message).toBe(
      "File content does not match its declared image type"
    );
  });

  test("the same email in capital letters returns 409", async () => {
    await registerWithAvatar();
    const res = await registerWithAvatar({
      email: user.email.toUpperCase(),
    });
    expect(res.status).toBe(409);
    expect(res.body.message).toBe("An account with this email already exists");
  });

  test("ignores a role sent by the client", async () => {
    const res = await registerWithAvatar({ role: "admin" });
    expect(res.status).toBe(201);
    expect(res.body.user.role).toBe("customer");
  });

  test.each([
    [{ name: "A", confirmPassword: user.password }, "Full name must be at least 2 characters"],
    [{ email: "notanemail" }, "Please enter a valid email address"],
    [{ password: "abc", confirmPassword: "abc" }, "Password must be at least 8 characters"],
    [
      { password: "a".repeat(73), confirmPassword: "a".repeat(73) },
      "Password must be at most 72 characters",
    ],
    [{ acceptedTerms: "false" }, "You must agree to the Terms and Conditions to register"],
  ])("rejects bad input %#: %s", async (overrides, message) => {
    const res = await registerWithAvatar(overrides);
    expect(res.status).toBe(400);
    expect(res.body.message).toBe(message);
  });
});
