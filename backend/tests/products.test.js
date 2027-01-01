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
import { PDF, TEXT, asPdf } from "./helpers/files.js";

const sampleProduct = {
  name: "ElectroTest Laptop 15",
  category: "Laptops",
  brand: "ElectroCart",
  price: 1599,
  stock: 8,
  badge: "New",
  specs: "16-Core CPU • 32GB RAM • 1TB SSD",
};

beforeEach(resetDb);
afterAll(async () => {
  await fs.rm(UPLOAD_ROOT, { recursive: true, force: true });
  await closeDb();
});

describe("products, PDF manuals & wishlist", () => {
  test("GET /api/products returns seeded products and supports price_asc sorting", async () => {
    const res = await request(app).get("/api/products?sort=price_asc");
    expect(res.status).toBe(200);
    expect(res.body.products.length).toBeGreaterThan(0);
    const prices = res.body.products.map((p) => p.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test("customer cannot create a product (403 RBAC)", async () => {
    const customer = await loginAsCustomer(app);
    const res = await customer.post("/api/products").send(sampleProduct);
    expect(res.status).toBe(403);
  });

  test("admin can create, update, and delete a product", async () => {
    const admin = await loginAsAdmin(app);
    const created = await admin
      .post("/api/products")
      .send(sampleProduct)
      .expect(201);
    const id = created.body.product.id;

    const updated = await admin
      .put(`/api/products/${id}`)
      .send({ ...sampleProduct, price: 1499 })
      .expect(200);
    expect(updated.body.product.price).toBe(1499);

    await admin.delete(`/api/products/${id}`).expect(200);
    await request(app).get(`/api/products/${id}`).expect(404);
  });

  test("admin can upload a valid PDF manual and rejects fake PDFs", async () => {
    const admin = await loginAsAdmin(app);
    const bad = await admin
      .put("/api/products/1/manual")
      .attach("file", TEXT, asPdf);
    expect(bad.status).toBe(400);

    const ok = await admin
      .put("/api/products/1/manual")
      .attach("file", PDF, asPdf);
    expect(ok.status).toBe(200);
    expect(ok.body.product.has_manual).toBe(true);

    const open = await request(app).get("/api/products/1/manual");
    expect(open.status).toBe(200);
    expect(open.headers["content-type"]).toMatch(/pdf/);
  });

  test("wishlist save, list mine, admin interested users, and remove", async () => {
    const customer = await loginAsCustomer(app);
    const admin = await loginAsAdmin(app);

    await customer.post("/api/products/1/wishlist").expect(201);
    const mine = await customer.get("/api/products/wishlist/mine").expect(200);
    expect(mine.body.products.map((p) => p.id)).toContain(1);

    const interested = await admin
      .get("/api/products/1/interested")
      .expect(200);
    expect(interested.body.users.length).toBe(1);
    expect(interested.body.users[0].email).toBe("sita@example.com");

    await customer.delete("/api/products/1/wishlist").expect(200);
  });
});
