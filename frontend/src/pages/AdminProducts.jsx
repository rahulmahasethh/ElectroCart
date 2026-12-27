import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import ProductForm from "../components/products/ProductForm";
import AdminProductCard from "../components/products/AdminProductCard";
import AdminUsersTable from "../components/dashboard/AdminUsersTable";
import { useDebounce } from "../hooks/useDebounce";
import { useToast } from "../hooks/useToast";
import { PRODUCT_CATEGORIES } from "../utils/validators";
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
  uploadProductImage,
} from "../api/products";

const CATEGORIES = ["All", ...PRODUCT_CATEGORIES];

export default function AdminProducts() {
  const toast = useToast();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [editing, setEditing] = useState(null);

  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    let ignore = false;
    getProducts({ search: debouncedSearch, category })
      .then((data) => {
        if (ignore) return;
        setProducts(data.products || []);
        setError("");
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [debouncedSearch, category]);

  function openForm(product = {}) {
    setNotice("");
    setEditing(product);
  }

  async function handleCreate(data, imageFile) {
    const res = await createProduct(data);
    let product = res.product;

    if (imageFile) {
      const formData = new FormData();
      formData.append("image", imageFile);
      const uploaded = await uploadProductImage(product.id, formData);
      product = uploaded.product;
    }

    setProducts((prev) => [...prev, product]);
    setEditing(null);
    setNotice("Product added to PostgreSQL catalog");
    toast("Product added to catalog");
  }

  async function handleUpdate(data, imageFile) {
    const res = await updateProduct(editing.id, data);
    let product = res.product;

    if (imageFile) {
      const formData = new FormData();
      formData.append("image", imageFile);
      const uploaded = await uploadProductImage(product.id, formData);
      product = uploaded.product;
    }

    setProducts((prev) =>
      prev.map((item) => (item.id === product.id ? product : item))
    );
    setEditing(null);
    setNotice("Product updated successfully");
    toast("Product updated successfully");
  }

  function replaceProduct(updated) {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === updated.id ? { ...item, ...updated } : item
      )
    );
  }

  async function handleDelete(product) {
    setNotice("");
    try {
      await deleteProduct(product.id);
      setProducts((prev) => prev.filter((item) => item.id !== product.id));
      setNotice(`Deleted "${product.name}"`);
      toast(`Deleted "${product.name}"`, "info");
    } catch (err) {
      setError(err.message);
      toast(err.message, "error");
    }
  }

  const isEditingExisting = editing && editing.id;

  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-wider text-brand-600 uppercase">
              Admin RBAC Inventory Console
            </p>
            <h1 className="mt-1 text-2xl font-bold text-navy-900 sm:text-3xl">
              Manage ElectroCart Products
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {products.length} products in PostgreSQL &bull; Protected by Admin
              Role-Based Access Control
            </p>
          </div>

          <Button className="w-full sm:w-auto" onClick={() => openForm()}>
            Add Product
          </Button>
        </div>

        <div className="mt-6 flex flex-col gap-4">
          <Alert type="success">{notice}</Alert>
          <Alert type="error">{error}</Alert>

          {editing && (
            <ProductForm
              key={editing.id ?? "new"}
              initial={isEditingExisting ? editing : null}
              title={isEditingExisting ? "Edit Product" : "Add New Product"}
              submitLabel={isEditingExisting ? "Save Changes" : "Create Product"}
              onSubmit={isEditingExisting ? handleUpdate : handleCreate}
              onCancel={() => setEditing(null)}
            />
          )}

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-end">
            <div className="flex-1">
              <Input
                id="admin-product-search"
                type="search"
                label="Search products"
                placeholder="Search by name, brand, or specs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCategory(tab)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    category === tab
                      ? "bg-brand-600 text-white"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:text-brand-700"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6">
          {loading ? (
            <p className="text-sm text-slate-600">Loading products...</p>
          ) : products.length === 0 ? (
            <p className="text-sm text-slate-600">No products found.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <AdminProductCard
                  key={product.id}
                  product={product}
                  onEdit={openForm}
                  onDelete={handleDelete}
                  onProductChange={replaceProduct}
                />
              ))}
            </div>
          )}
        </div>

        <div className="mt-10">
          <AdminUsersTable />
        </div>
      </Container>
    </section>
  );
}
