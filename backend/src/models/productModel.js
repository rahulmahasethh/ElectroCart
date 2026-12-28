import pool from "../config/db.js";

const INITIAL_PRODUCTS = [
  {
    name: "Apex UltraBook Pro 16",
    category: "Laptops",
    brand: "Apex Computing",
    price: 1999,
    stock: 14,
    rating: 4.9,
    reviewsCount: 642,
    specs: "16-Core CPU • 64GB RAM • 2TB NVMe SSD",
    badge: "Best Seller",
    image: "/images/laptop.jpg",
  },
  {
    name: "NovaPhone 16 Pro Max",
    category: "Smartphones",
    brand: "NovaTech",
    price: 1199,
    stock: 22,
    rating: 4.8,
    reviewsCount: 418,
    specs: '6.7" OLED 120Hz • 256GB • 5G Titanium',
    badge: "Top Rated",
    image: "/images/smartphone.jpg",
  },
  {
    name: "Studio ANC Wireless Headphones",
    category: "Headphones",
    brand: "SonicPulse",
    price: 349,
    stock: 30,
    rating: 4.8,
    reviewsCount: 510,
    specs: "40h Battery • Lossless USB-C • Adaptive ANC",
    badge: "Audiophile Pick",
    image: "/images/headphones.jpg",
  },
  {
    name: "Quantum Thunderbolt 4 Dock",
    category: "Accessories",
    brand: "Quantum",
    price: 279,
    stock: 18,
    rating: 4.7,
    reviewsCount: 189,
    specs: "12-in-1 Hub • Dual 4K@120Hz • 100W PD",
    badge: "Essential",
    image: "/images/dock.jpg",
  },
  {
    name: "PulseWatch Ultra S2",
    category: "Smart Devices",
    brand: "PulseTech",
    price: 429,
    stock: 25,
    rating: 4.8,
    reviewsCount: 312,
    specs: "AMOLED Display • GPS • 72h Battery Life",
    badge: "New Arrival",
    image: "/images/smartwatch.jpg",
  },
  {
    name: "ZenBook Pro Studio 16 OLED",
    category: "Laptops",
    brand: "ZenTech Labs",
    price: 1849,
    stock: 11,
    rating: 4.7,
    reviewsCount: 419,
    specs: "14-Core CPU • 32GB DDR5 • 1TB NVMe SSD • RTX 4070",
    badge: "Creator Choice",
    image: "/images/laptop-zenbook.jpg",
  },
  {
    name: "Razer Blade Titanium X",
    category: "Laptops",
    brand: "Blade Precision",
    price: 2299,
    stock: 7,
    rating: 4.8,
    reviewsCount: 330,
    specs: "Ryzen 9 • 32GB DDR5 • 2TB PCIe 4.0 • RTX 4080",
    badge: "Top GPU",
    image: "/images/laptop-gaming.jpg",
  },
  {
    name: "PixelPro 9 Ultra 5G",
    category: "Smartphones",
    brand: "Vertex Mobile",
    price: 999,
    stock: 19,
    rating: 4.8,
    reviewsCount: 285,
    specs: '6.8" LTPO OLED • 512GB • AI Triple Camera',
    badge: "AI Camera",
    image: "/images/smartphone-pixel.jpg",
  },
  {
    name: "FoldX Titanium Studio",
    category: "Smartphones",
    brand: "NovaTech",
    price: 1599,
    stock: 9,
    rating: 4.7,
    reviewsCount: 194,
    specs: '7.6" Foldable AMOLED • 512GB • Dual-Cell 5G',
    badge: "Flagship Fold",
    image: "/images/smartphone-fold.jpg",
  },
  {
    name: "PulseBuds Pro ANC",
    category: "Headphones",
    brand: "SonicPulse",
    price: 229,
    stock: 34,
    rating: 4.7,
    reviewsCount: 472,
    specs: "36h Total Battery • Spatial Audio • IPX5 Wireless",
    badge: "Compact Pick",
    image: "/images/earbuds.jpg",
  },
  {
    name: "AeroMax Open-Back Studio",
    category: "Headphones",
    brand: "AeroAudio",
    price: 499,
    stock: 12,
    rating: 4.9,
    reviewsCount: 215,
    specs: "50mm Planar Drivers • Reference Open-Back • 3.5mm/XLR",
    badge: "Studio Pro",
    image: "/images/headphones-studio.jpg",
  },
  {
    name: "Precision Mech Keyboard Pro TKL",
    category: "Accessories",
    brand: "KeyForge",
    price: 189,
    stock: 26,
    rating: 4.9,
    reviewsCount: 540,
    specs: "CNC Aluminum • Tri-Mode Wireless • Hot-Swap Switches",
    badge: "Hot-Swap",
    image: "/images/keyboard.jpg",
  },
  {
    name: 'Apex Studio Display 27" 5K',
    category: "Accessories",
    brand: "Apex Computing",
    price: 1499,
    stock: 8,
    rating: 4.8,
    reviewsCount: 312,
    specs: "5120×2880 Nano-Texture • 600 nits • 12MP Cam",
    badge: "5K Retina",
    image: "/images/monitor.jpg",
  },
  {
    name: "EchoSphere Smart Speaker",
    category: "Smart Devices",
    brand: "SoundGrid",
    price: 149,
    stock: 28,
    rating: 4.6,
    reviewsCount: 368,
    specs: "360° Spatial Room Audio • Thread & Matter Hub",
    badge: "Smart Home",
    image: "/images/smart-speaker.jpg",
  },
  {
    name: 'VisionTab Pro 12.9" M4',
    category: "Smart Devices",
    brand: "Apex Computing",
    price: 1099,
    stock: 15,
    rating: 4.9,
    reviewsCount: 274,
    specs: '12.9" Tandem OLED • Stylus Support • Wi-Fi 7',
    badge: "Editor Choice",
    image: "/images/tablet.jpg",
  },
];

function formatProduct(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    brand: row.brand,
    price: Number(row.price),
    stock: Number(row.stock),
    rating: Number(row.rating),
    reviewsCount: Number(row.reviews_count),
    specs: row.specs,
    badge: row.badge || "",
    image: row.image,
    has_manual: Boolean(row.manual_path),
    saved_count: row.saved_count !== undefined ? Number(row.saved_count) : 0,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

export async function createProductsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      category VARCHAR(80) NOT NULL,
      brand VARCHAR(80) NOT NULL,
      price INTEGER NOT NULL CHECK (price > 0),
      stock INTEGER NOT NULL DEFAULT 10 CHECK (stock >= 0),
      rating NUMERIC(2, 1) NOT NULL DEFAULT 4.8,
      reviews_count INTEGER NOT NULL DEFAULT 0,
      specs TEXT NOT NULL,
      badge VARCHAR(50) NOT NULL DEFAULT '',
      image VARCHAR(255) NOT NULL DEFAULT '/images/laptop.jpg',
      manual_path TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);

  await pool.query(
    "ALTER TABLE products ADD COLUMN IF NOT EXISTS manual_path TEXT"
  );

  await pool.query(`
    CREATE UNIQUE INDEX IF NOT EXISTS products_name_brand_unique
    ON products (LOWER(name), LOWER(brand))
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS wishlists (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      UNIQUE (user_id, product_id)
    )
  `);
}

export async function seedProducts() {
  const result = await pool.query(
    "SELECT COUNT(*)::int AS count FROM products"
  );
  if (result.rows[0].count === 0) {
    for (const item of INITIAL_PRODUCTS) {
      await pool.query(
        `INSERT INTO products
         (name, category, brand, price, stock, rating, reviews_count, specs, badge, image)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
        [
          item.name,
          item.category,
          item.brand,
          item.price,
          item.stock,
          item.rating,
          item.reviewsCount,
          item.specs,
          item.badge,
          item.image,
        ]
      );
    }
    console.log("Seeded initial ElectroCart products");
  }

  await pool.query(
    `UPDATE products
     SET image = REPLACE(image, '.svg', '.jpg')
     WHERE image LIKE '/images/%.svg'`
  );
}

const SORT_MAP = {
  price_asc: "p.price ASC",
  price_desc: "p.price DESC",
  rating_desc: "p.rating DESC, p.reviews_count DESC",
  newest: "p.created_at DESC, p.id DESC",
  default: "p.id ASC",
};

export async function findAll({ category, search, sort } = {}) {
  const conditions = [];
  const values = [];

  if (
    typeof category === "string" &&
    category.trim() &&
    category.trim().toLowerCase() !== "all"
  ) {
    values.push(category.trim().toLowerCase());
    conditions.push(`LOWER(category) = $${values.length}`);
  }

  if (typeof search === "string" && search.trim()) {
    values.push(`%${search.trim().toLowerCase()}%`);
    const idx = values.length;
    conditions.push(
      `(LOWER(name) LIKE $${idx} OR LOWER(brand) LIKE $${idx} OR LOWER(specs) LIKE $${idx} OR LOWER(category) LIKE $${idx})`
    );
  }

  const orderBy = SORT_MAP[sort] || SORT_MAP.default;
  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const result = await pool.query(
    `SELECT p.*, COUNT(w.id)::int AS saved_count
     FROM products p
     LEFT JOIN wishlists w ON w.product_id = p.id
     ${where.replace(/\b(category|name|brand|specs)\b/g, "p.$1")}
     GROUP BY p.id
     ORDER BY ${orderBy}`,
    values
  );
  return result.rows.map(formatProduct);
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT p.*, COUNT(w.id)::int AS saved_count
     FROM products p
     LEFT JOIN wishlists w ON w.product_id = p.id
     WHERE p.id = $1
     GROUP BY p.id`,
    [id]
  );
  return formatProduct(result.rows[0]);
}

export async function findRawById(id) {
  const result = await pool.query("SELECT * FROM products WHERE id = $1", [id]);
  return result.rows[0];
}

export async function create({
  name,
  category,
  brand,
  price,
  stock,
  specs,
  badge,
  image,
}) {
  const result = await pool.query(
    `INSERT INTO products (name, category, brand, price, stock, specs, badge, image)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`,
    [name, category, brand, price, stock, specs, badge, image]
  );
  return formatProduct(result.rows[0]);
}

export async function update(
  id,
  { name, category, brand, price, stock, specs, badge, image }
) {
  const result = await pool.query(
    `UPDATE products
     SET name = $1,
         category = $2,
         brand = $3,
         price = $4,
         stock = $5,
         specs = $6,
         badge = $7,
         image = $8,
         updated_at = NOW()
     WHERE id = $9
     RETURNING *`,
    [name, category, brand, price, stock, specs, badge, image, id]
  );
  return formatProduct(result.rows[0]);
}

export async function remove(id) {
  const result = await pool.query(
    "DELETE FROM products WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0] || null;
}

export async function setManual(id, manualPath) {
  const result = await pool.query(
    `UPDATE products
     SET manual_path = $1, updated_at = NOW()
     WHERE id = $2
     RETURNING *`,
    [manualPath, id]
  );
  return formatProduct(result.rows[0]);
}

export async function saveToWishlist(userId, productId) {
  const result = await pool.query(
    `INSERT INTO wishlists (user_id, product_id)
     VALUES ($1, $2)
     RETURNING *`,
    [userId, productId]
  );
  return result.rows[0];
}

export async function removeFromWishlist(userId, productId) {
  const result = await pool.query(
    "DELETE FROM wishlists WHERE user_id = $1 AND product_id = $2 RETURNING *",
    [userId, productId]
  );
  return result.rows[0];
}

export async function isWishlisted(userId, productId) {
  const result = await pool.query(
    "SELECT 1 FROM wishlists WHERE user_id = $1 AND product_id = $2",
    [userId, productId]
  );
  return result.rowCount > 0;
}

export async function findSavedProducts(userId) {
  const result = await pool.query(
    `SELECT p.*, (SELECT COUNT(*)::int FROM wishlists w2 WHERE w2.product_id = p.id) AS saved_count
     FROM wishlists w
     JOIN products p ON p.id = w.product_id
     WHERE w.user_id = $1
     ORDER BY w.created_at DESC`,
    [userId]
  );
  return result.rows.map(formatProduct);
}

export async function listSavedUsers(productId) {
  const result = await pool.query(
    `SELECT u.id, u.name, u.email, u.avatar_path, w.created_at AS saved_at
     FROM wishlists w
     JOIN users u ON u.id = w.user_id
     WHERE w.product_id = $1
     ORDER BY w.created_at DESC`,
    [productId]
  );
  return result.rows;
}
