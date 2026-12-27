export function errorHandler(err, req, res, next) {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({ message: "File is too large" });
  }

  if (err.code === "LIMIT_UNEXPECTED_FILE") {
    return res.status(400).json({ message: "Unexpected file field" });
  }

  if (err.code === "LIMIT_FILE_COUNT") {
    return res.status(400).json({ message: "Only one file can be uploaded at a time" });
  }

  if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
    return res.status(401).json({ message: "Invalid or expired session token" });
  }

  if (err.code === "23505") {
    const isProduct =
      err.table === "products" || err.constraint?.includes("product");
    return res.status(409).json({
      message: isProduct
        ? "A product with this name and brand already exists"
        : "An account with this email already exists",
    });
  }

  const status = err.status || 500;
  if (status >= 500) {
    console.error(err);
  }

  res.status(status).json({
    message: status < 500 ? err.message : "Something went wrong on the server",
  });
}
