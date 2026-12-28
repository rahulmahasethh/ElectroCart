import { AppError } from "../utils/AppError.js";
import * as Product from "../models/productModel.js";
import { removeUpload, uploadPath } from "../utils/files.js";

const CATEGORY_DEFAULT_IMAGE = {
  Laptops: "/images/laptop.jpg",
  Smartphones: "/images/smartphone.jpg",
  Headphones: "/images/headphones.jpg",
  Accessories: "/images/dock.jpg",
  "Smart Devices": "/images/smartwatch.jpg",
};

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid product id", 400);
  }
  return id;
}

function buildProductPayload(body) {
  const category = body.category.trim();
  const imageInput = typeof body.image === "string" ? body.image.trim() : "";

  return {
    name: body.name.trim(),
    category,
    brand: body.brand.trim(),
    price: Number(body.price),
    stock:
      body.stock === undefined || body.stock === "" ? 10 : Number(body.stock),
    specs: body.specs.trim(),
    badge: typeof body.badge === "string" ? body.badge.trim() : "",
    image: imageInput || CATEGORY_DEFAULT_IMAGE[category] || "/images/laptop.jpg",
  };
}

export async function getFeaturedProducts(req, res) {
  const products = await Product.findAll();
  res.json({ products });
}

export async function getProducts(req, res) {
  const { category, search, sort } = req.query;
  const products = await Product.findAll({ category, search, sort });
  res.json({ products });
}

export async function getProductById(req, res) {
  const product = await Product.findById(parseId(req.params.id));
  if (!product) {
    throw new AppError("Product not found", 404);
  }
  res.json({ product });
}

export async function createProduct(req, res) {
  const product = await Product.create(buildProductPayload(req.body));
  res.status(201).json({
    message: "Product created successfully",
    product,
  });
}

export async function updateProduct(req, res) {
  const id = parseId(req.params.id);
  const product = await Product.update(id, buildProductPayload(req.body));
  if (!product) {
    throw new AppError("Product not found", 404);
  }
  res.json({
    message: "Product updated successfully",
    product,
  });
}

export async function deleteProduct(req, res) {
  const product = await Product.remove(parseId(req.params.id));
  if (!product) {
    throw new AppError("Product not found", 404);
  }
  if (product.image?.startsWith("/uploads/")) {
    await removeUpload(product.image);
  }
  if (product.manual_path) {
    await removeUpload(product.manual_path);
  }
  res.json({
    message: "Product deleted successfully",
    product,
  });
}

export async function uploadProductManualHandler(req, res) {
  if (!req.file) {
    throw new AppError("Choose a PDF manual to upload", 400);
  }

  const newPath = `documents/${req.file.filename}`;
  const id = parseId(req.params.id);

  try {
    const existing = await Product.findRawById(id);
    if (!existing) {
      await removeUpload(newPath);
      throw new AppError("Product not found", 404);
    }

    const updated = await Product.setManual(id, newPath);
    if (existing.manual_path && existing.manual_path !== newPath) {
      await removeUpload(existing.manual_path);
    }
    res.json({
      message: "Product PDF manual uploaded successfully",
      product: updated,
    });
  } catch (error) {
    await removeUpload(newPath);
    throw error;
  }
}

export async function deleteProductManualHandler(req, res) {
  const id = parseId(req.params.id);
  const existing = await Product.findRawById(id);
  if (!existing) {
    throw new AppError("Product not found", 404);
  }

  const updated = await Product.setManual(id, null);
  await removeUpload(existing.manual_path);
  res.json({
    message: "Product PDF manual removed",
    product: updated,
  });
}

export async function downloadProductManualHandler(req, res, next) {
  const existing = await Product.findRawById(parseId(req.params.id));
  if (!existing) {
    throw new AppError("Product not found", 404);
  }
  if (!existing.manual_path) {
    throw new AppError("This product has no PDF manual yet", 404);
  }

  const safeName = existing.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  res.sendFile(
    uploadPath(existing.manual_path),
    {
      headers: {
        "Content-Disposition": `inline; filename="${safeName}-manual.pdf"`,
      },
    },
    (err) => {
      if (err && !res.headersSent) {
        next(new AppError("PDF file not found on server", 404));
      }
    }
  );
}

export async function saveProductToWishlist(req, res) {
  const product = await Product.findById(parseId(req.params.id));
  if (!product) {
    throw new AppError("Product not found", 404);
  }

  try {
    const entry = await Product.saveToWishlist(req.user.id, product.id);
    res.status(201).json({
      message: `Saved ${product.name} to wishlist`,
      wishlist: entry,
    });
  } catch (error) {
    if (error.code === "23505") {
      throw new AppError("Product is already in your wishlist", 409);
    }
    throw error;
  }
}

export async function removeProductFromWishlist(req, res) {
  const product = await Product.findById(parseId(req.params.id));
  if (!product) {
    throw new AppError("Product not found", 404);
  }

  const removed = await Product.removeFromWishlist(req.user.id, product.id);
  if (!removed) {
    throw new AppError("Product is not in your wishlist", 404);
  }
  res.json({ message: `Removed ${product.name} from wishlist` });
}

export async function getMySavedProducts(req, res) {
  const products = await Product.findSavedProducts(req.user.id);
  res.json({ products });
}

export async function getInterestedUsers(req, res) {
  const product = await Product.findById(parseId(req.params.id));
  if (!product) {
    throw new AppError("Product not found", 404);
  }
  const users = await Product.listSavedUsers(product.id);
  res.json({ users });
}

export async function uploadProductImageHandler(req, res) {
  if (!req.file) {
    throw new AppError("Choose a product image to upload", 400);
  }

  const id = parseId(req.params.id);
  const existing = await Product.findById(id);
  if (!existing) {
    await removeUpload(`products/${req.file.filename}`);
    throw new AppError("Product not found", 404);
  }

  const newImageUrl = `/uploads/products/${req.file.filename}`;
  const oldImageUrl = existing.image;

  try {
    const product = await Product.update(id, {
      ...existing,
      image: newImageUrl,
    });
    if (oldImageUrl?.startsWith("/uploads/") && oldImageUrl !== newImageUrl) {
      await removeUpload(oldImageUrl);
    }
    res.json({
      message: "Product image updated successfully",
      product,
    });
  } catch (error) {
    await removeUpload(`products/${req.file.filename}`);
    throw error;
  }
}
