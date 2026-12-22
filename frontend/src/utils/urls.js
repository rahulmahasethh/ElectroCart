const UPLOADS_URL =
  import.meta.env.VITE_UPLOADS_URL || "http://localhost:8000/uploads";

export function uploadUrl(relativePath) {
  if (!relativePath) return "";
  if (relativePath.startsWith("http://") || relativePath.startsWith("https://")) {
    return relativePath;
  }
  const clean = relativePath.startsWith("/uploads/")
    ? relativePath.slice("/uploads/".length)
    : relativePath.replace(/^\/+/, "");
  return `${UPLOADS_URL}/${clean}`;
}

export function resolveProductImage(image) {
  if (!image) return "/images/laptop.jpg";
  if (image.startsWith("/uploads/")) {
    return uploadUrl(image);
  }
  return image;
}
