import dotenv from "dotenv";
dotenv.config();

import pool from "../config/db.js";
import { seedAdmin } from "../config/seedAdmin.js";

try {
  await pool.query("DELETE FROM users WHERE role != 'admin'");
  await seedAdmin();
  console.log("Cleared non-admin users and verified admin account.");
} finally {
  await pool.end();
}
