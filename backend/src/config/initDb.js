import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createPasswordResetsTable } from "../models/passwordResetModel.js";
import { createProductsTable, seedProducts } from "../models/productModel.js";
import { createReviewsTable } from "../models/reviewModel.js";
import { seedAdmin } from "./seedAdmin.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createPasswordResetsTable();
  await seedAdmin();
  await createProductsTable();
  await createReviewsTable();
  await seedProducts();
}
