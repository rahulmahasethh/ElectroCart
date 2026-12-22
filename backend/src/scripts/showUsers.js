import dotenv from "dotenv";
dotenv.config();

import pool from "../config/db.js";
import { findAllUsers } from "../models/userModel.js";

try {
  const users = await findAllUsers();
  console.table(
    users.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      avatar: u.avatar_path || "(none)",
    }))
  );
} finally {
  await pool.end();
}
