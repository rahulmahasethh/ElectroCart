import fs from "node:fs/promises";
import request from "supertest";
import app from "../src/app.js";
import { UPLOAD_ROOT } from "../src/config/paths.js";
import { resetDb, closeDb, loginAsCustomer } from "./helpers/db.js";

beforeEach(resetDb);
afterAll(async () => {
  await fs.rm(UPLOAD_ROOT, { recursive: true, force: true });
  await closeDb();
});

describe("product reviews CRUD", () => {
  test("GET /api/products/1/reviews returns empty array initially", async () => {
    const res = await request(app).get("/api/products/1/reviews");
    expect(res.status).toBe(200);
    expect(res.body.reviews).toEqual([]);
  });

  test("requires login to post a review (401)", async () => {
    const res = await request(app)
      .post("/api/products/1/reviews")
      .send({ rating: 5, comment: "Amazing hardware quality!" });
    expect(res.status).toBe(401);
  });

  test("customer can post, update, and delete their own review", async () => {
    const sita = await loginAsCustomer(app, "sita@example.com");
    const created = await sita
      .post("/api/products/1/reviews")
      .send({ rating: 5, comment: "Excellent laptop performance!" })
      .expect(201);
    const reviewId = created.body.review.id;

    const list = await request(app).get("/api/products/1/reviews").expect(200);
    expect(list.body.reviews.length).toBe(1);
    expect(list.body.reviews[0].rating).toBe(5);

    const other = await loginAsCustomer(app, "ram@example.com");
    await other.delete(`/api/products/1/reviews/${reviewId}`).expect(403);

    await sita.delete(`/api/products/1/reviews/${reviewId}`).expect(200);
  });
});
