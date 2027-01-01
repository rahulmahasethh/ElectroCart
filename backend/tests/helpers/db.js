import request from "supertest";
import pool from "../../src/config/db.js";
import { initDb } from "../../src/config/initDb.js";
import { PNG, asPng } from "./files.js";

// Empty every table, then let the app's own seed code fill them again.
export async function resetDb() {
  await initDb();
  await pool.query(
    "TRUNCATE users, password_resets, reviews, wishlists, products RESTART IDENTITY CASCADE"
  );
  await initDb();
}

export async function closeDb() {
  await pool.end();
}

// An "agent" keeps cookies between requests, like a browser.
export async function loginAsAdmin(app) {
  const agent = request.agent(app);
  await agent
    .post("/api/auth/login")
    .send({
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
    })
    .expect(200);
  return agent;
}

export async function loginAsCustomer(app, email = "sita@example.com") {
  const agent = request.agent(app);
  await agent
    .post("/api/auth/register")
    .field("name", "Sita Sharma")
    .field("email", email)
    .field("password", "Password123")
    .field("confirmPassword", "Password123")
    .field("acceptedTerms", "true")
    .attach("avatar", PNG, asPng)
    .expect(201);

  await agent
    .post("/api/auth/login")
    .send({ email, password: "Password123" })
    .expect(200);
  return agent;
}

export { pool };
