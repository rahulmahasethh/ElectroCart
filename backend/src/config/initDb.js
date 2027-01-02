import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable, seedAdminUser } from "../models/userModel.js";
import { createProductsTable, seedProducts } from "../models/productModel.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await seedAdminUser();
  await createProductsTable();
  await seedProducts();
}
