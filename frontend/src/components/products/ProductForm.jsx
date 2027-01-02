import { useState } from "react";
import Card from "../ui/Card";
import Input from "../ui/Input";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import {
  PRODUCT_CATEGORIES,
  validateProduct,
} from "../../utils/validators";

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
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const nextErrors = validateProduct(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit({
        name: form.name.trim(),
        category: form.category,
        brand: form.brand.trim(),
        price: Number(form.price),
        stock: form.stock === "" ? 10 : Number(form.stock),
        badge: form.badge.trim(),
        specs: form.specs.trim(),
      });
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
