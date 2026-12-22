import bcrypt from "bcryptjs";
import { upsertAdmin } from "../models/userModel.js";

export async function seedAdmin() {
  const email = (process.env.ADMIN_EMAIL || "admin@electrocart.io")
    .trim()
    .toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "Admin@1234";

  if (password.length < 8) {
    throw new Error("ADMIN_PASSWORD must be at least 8 characters");
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await upsertAdmin("ElectroCart Admin", email, passwordHash);
  console.log(`Admin account ready for ${email}`);
}
