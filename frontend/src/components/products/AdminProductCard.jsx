import { useState } from "react";
import Card from "../ui/Card";
import Button from "../ui/Button";
import { resolveProductImage } from "../../utils/urls";

export default function AdminProductCard({ product, onEdit, onDelete }) {
  const [confirming, setConfirming] = useState(false);

  return (
    <Card className="flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-brand-700 uppercase">
            {product.category} &bull; {product.brand}
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-semibold text-slate-700">
            Stock: {product.stock}
          </span>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <img
            src={resolveProductImage(product.image)}
            alt={product.name}
            className="h-14 w-14 rounded-xl bg-brand-50 object-cover"
          />
          <div>
            <h3 className="text-base font-bold text-navy-900">
              {product.name}
            </h3>
            <p className="text-sm font-extrabold text-brand-700">
              ${product.price.toLocaleString()}
            </p>
          </div>
        </div>

        <p className="mt-3 text-xs text-slate-500">{product.specs}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
        {confirming ? (
          <>
            <Button
              variant="danger"
              className="min-h-9 px-3.5 text-xs"
              onClick={() => onDelete(product)}
            >
              Yes, delete
            </Button>
            <Button
              variant="outline"
              className="min-h-9 px-3.5 text-xs"
              onClick={() => setConfirming(false)}
            >
              Cancel
            </Button>
          </>
        ) : (
          <>
            <Button
              variant="outline"
              className="min-h-9 px-3.5 text-xs"
              onClick={() => onEdit(product)}
            >
              Edit
            </Button>
            <Button
              variant="ghost"
              className="min-h-9 px-3.5 text-xs text-red-600 hover:bg-red-50"
              onClick={() => setConfirming(true)}
            >
              Delete
            </Button>
          </>
        )}
      </div>
    </Card>
  );
}
