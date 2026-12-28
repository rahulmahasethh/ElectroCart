import pool from "../config/db.js";

export async function createReviewsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS reviews (
      id SERIAL PRIMARY KEY,
      product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
      comment TEXT NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
      UNIQUE (product_id, user_id)
    )
  `);
}

export async function findByProductId(productId) {
  const result = await pool.query(
    `SELECT r.id, r.product_id, r.user_id, r.rating, r.comment, r.created_at, r.updated_at,
            u.name AS author_name, u.avatar_path AS author_avatar
     FROM reviews r
     JOIN users u ON u.id = r.user_id
     WHERE r.product_id = $1
     ORDER BY r.updated_at DESC`,
    [productId]
  );
  return result.rows;
}

export async function findReviewById(reviewId) {
  const result = await pool.query("SELECT * FROM reviews WHERE id = $1", [
    reviewId,
  ]);
  return result.rows[0] || null;
}

export async function syncProductStats(productId) {
  await pool.query(
    `UPDATE products
     SET rating = COALESCE(
           (SELECT ROUND(AVG(rating)::numeric, 1) FROM reviews WHERE product_id = $1),
           4.8
         ),
         reviews_count = (SELECT COUNT(*)::int FROM reviews WHERE product_id = $1),
         updated_at = NOW()
     WHERE id = $1`,
    [productId]
  );
}

export async function upsertReview(productId, userId, rating, comment) {
  const result = await pool.query(
    `INSERT INTO reviews (product_id, user_id, rating, comment)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (product_id, user_id)
     DO UPDATE SET rating = EXCLUDED.rating, comment = EXCLUDED.comment, updated_at = NOW()
     RETURNING *`,
    [productId, userId, rating, comment]
  );
  await syncProductStats(productId);
  return result.rows[0];
}

export async function removeReview(reviewId, productId) {
  const result = await pool.query(
    "DELETE FROM reviews WHERE id = $1 AND product_id = $2 RETURNING *",
    [reviewId, productId]
  );
  if (result.rows[0]) {
    await syncProductStats(productId);
  }
  return result.rows[0] || null;
}
