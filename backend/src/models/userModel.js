import bcrypt from "bcryptjs";
import pool from "../config/db.js";

const PUBLIC_COLUMNS = "id, name, email, role, accepted_terms, created_at";

export async function createUsersTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'customer'
        CHECK (role IN ('admin', 'customer')),
      accepted_terms BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function seedAdminUser() {
  const adminEmail = "admin@electrocart.io";
  const existing = await findByEmail(adminEmail);
  if (!existing) {
    const passwordHash = await bcrypt.hash("Admin@1234", 10);
    await pool.query(
      `INSERT INTO users (name, email, password_hash, role, accepted_terms)
       VALUES ($1, $2, $3, 'admin', TRUE)`,
      ["ElectroCart Admin", adminEmail, passwordHash]
    );
    console.log("Seeded default admin account: admin@electrocart.io");
  }
}

export async function findByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  return result.rows[0];
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id]
  );
  return result.rows[0];
}

export async function findAllUsers() {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users ORDER BY id ASC`
  );
  return result.rows;
}

export async function createUser(name, email, passwordHash, acceptedTerms = true) {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, accepted_terms)
     VALUES ($1, $2, $3, $4)
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash, acceptedTerms]
  );
  return result.rows[0];
}
