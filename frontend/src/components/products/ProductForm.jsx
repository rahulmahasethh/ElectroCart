import { useEffect, useState } from "react";
import Card from "../ui/Card";
import Input from "../ui/Input";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { resolveProductImage } from "../../utils/urls";
import {
  PRODUCT_CATEGORIES,
  validateProduct,
} from "../../utils/validators";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 5 * 1024 * 1024;

export default function ProductForm({
  initial,
  title,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState({
    name: initial?.name ?? "",
    category: initial?.category ?? "Laptops",
    brand: initial?.brand ?? "",
    price: initial?.price !== undefined ? String(initial.price) : "",
    stock: initial?.stock !== undefined ? String(initial.stock) : "10",
    badge: initial?.badge ?? "",
    specs: initial?.specs ?? "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleImageChange(e) {
    const file = e.target.files?.[0];
    setErrors((prev) => ({ ...prev, image: undefined }));

    if (!file) {
      setImageFile(null);
      setImagePreview("");
      return;
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      setImageFile(null);
      setImagePreview("");
      setErrors((prev) => ({
        ...prev,
        image: "Choose a JPG, PNG, or WebP image.",
      }));
      return;
    }

    if (file.size > MAX_SIZE) {
      setImageFile(null);
      setImagePreview("");
      setErrors((prev) => ({
        ...prev,
        image: "Product image must be smaller than 5 MB.",
      }));
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const nextErrors = validateProduct(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit(
        {
          name: form.name.trim(),
          category: form.category,
          brand: form.brand.trim(),
          price: Number(form.price),
          stock: form.stock === "" ? 10 : Number(form.stock),
          badge: form.badge.trim(),
          specs: form.specs.trim(),
          image: initial?.image || undefined,
        },
        imageFile
      );
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="mb-6">
      <h2 className="text-lg font-bold text-navy-900">{title}</h2>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-4 flex flex-col gap-4"
      >
        <Alert type="error">{serverError}</Alert>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            id="product-name"
            name="name"
            label="Product Name"
            placeholder="e.g. Apex Pro Gaming Monitor 32"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="product-category"
              className="text-sm font-semibold text-navy-900"
            >
              Category
            </label>
            <select
              id="product-category"
              name="category"
              value={form.category}
              onChange={handleChange}
              className="min-h-11 rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-navy-900 focus:border-brand-600 focus:outline-none"
            >
              {PRODUCT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="text-xs text-red-600">{errors.category}</p>
            )}
          </div>

          <Input
            id="product-brand"
            name="brand"
            label="Brand"
            placeholder="e.g. Apex Computing"
            value={form.brand}
            onChange={handleChange}
            error={errors.brand}
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              id="product-price"
              name="price"
              type="number"
              label="Price (USD)"
              placeholder="999"
              value={form.price}
              onChange={handleChange}
              error={errors.price}
            />

            <Input
              id="product-stock"
              name="stock"
              type="number"
              label="Stock Qty"
              placeholder="10"
              value={form.stock}
              onChange={handleChange}
              error={errors.stock}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            id="product-specs"
            name="specs"
            label="Key Specifications"
            placeholder="e.g. 16-Core CPU • 32GB RAM • 1TB SSD"
            value={form.specs}
            onChange={handleChange}
            error={errors.specs}
          />

          <Input
            id="product-badge"
            name="badge"
            label="Badge (Optional)"
            placeholder="e.g. New Arrival, Best Seller"
            value={form.badge}
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="product-image"
            className="text-sm font-semibold text-navy-900"
          >
            Product Image (Optional Upload)
          </label>
          <div className="flex flex-col items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:flex-row sm:items-center">
            {imagePreview || initial?.image ? (
              <img
                src={imagePreview || resolveProductImage(initial.image)}
                alt="Product preview"
                className="h-16 w-24 shrink-0 rounded-lg border border-slate-200 bg-white object-cover"
              />
            ) : (
              <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white text-xs text-slate-400">
                No photo
              </div>
            )}
            <div className="w-full space-y-1">
              <input
                id="product-image"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="w-full text-xs text-slate-600 file:mr-3 file:min-h-9 file:cursor-pointer file:rounded-lg file:border-0 file:bg-brand-600 file:px-3 file:text-xs file:font-semibold file:text-white hover:file:bg-brand-700"
              />
              <p className="text-xs text-slate-500">
                JPG, PNG, or WebP up to 5 MB. Leave empty to keep the current
                image.
              </p>
            </div>
          </div>
          {errors.image && (
            <p className="text-xs text-red-600">{errors.image}</p>
          )}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="submit" disabled={submitting}>
            {submitting ? "Saving..." : submitLabel}
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
}
