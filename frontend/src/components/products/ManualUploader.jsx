import { useState } from "react";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { useToast } from "../../hooks/useToast";
import {
  manualUrl,
  removeProductManual,
  uploadProductManual,
} from "../../api/products";

const MAX_SIZE = 5 * 1024 * 1024;

export default function ManualUploader({ product, onChange }) {
  const toast = useToast();
  const [file, setFile] = useState(null);
  const [inputKey, setInputKey] = useState(0);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function handleChoose(e) {
    const chosen = e.target.files?.[0];
    setError("");

    if (!chosen) {
      setFile(null);
      return;
    }
    if (chosen.type !== "application/pdf") {
      setFile(null);
      setError("Choose a valid PDF file.");
      return;
    }
    if (chosen.size > MAX_SIZE) {
      setFile(null);
      setError("The PDF must be smaller than 5 MB.");
      return;
    }
    setFile(chosen);
  }

  async function handleUpload() {
    if (!file) return;
    setBusy(true);
    setError("");

    try {
      const form = new FormData();
      form.append("file", file);
      const data = await uploadProductManual(product.id, form);
      onChange(data.product);
      setFile(null);
      setInputKey((k) => k + 1);
      toast("Spec sheet PDF uploaded");
    } catch (err) {
      setError(err.message);
      toast(err.message, "error");
    } finally {
      setBusy(false);
    }
  }

  async function handleRemove() {
    setBusy(true);
    setError("");

    try {
      const data = await removeProductManual(product.id);
      onChange(data.product);
      toast("Spec sheet PDF removed", "info");
    } catch (err) {
      setError(err.message);
      toast(err.message, "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-2 rounded-xl bg-slate-50 p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold text-navy-900">
          Spec Sheet PDF:{" "}
          <span
            className={
              product.has_manual ? "text-emerald-700" : "text-slate-500"
            }
          >
            {product.has_manual ? "Uploaded" : "None yet"}
          </span>
        </p>
        {product.has_manual && (
          <a
            href={manualUrl(product.id)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-brand-700 hover:underline"
          >
            Open PDF
          </a>
        )}
      </div>

      <Alert type="error">{error}</Alert>

      <input
        key={inputKey}
        type="file"
        accept="application/pdf"
        onChange={handleChoose}
        aria-label={`Spec sheet PDF for ${product.name}`}
        className="w-full text-xs text-slate-600 file:mr-3 file:min-h-8 file:cursor-pointer file:rounded-lg file:border-0 file:bg-brand-600 file:px-3 file:text-xs file:font-semibold file:text-white hover:file:bg-brand-700"
      />

      <div className="flex flex-wrap gap-2">
        <Button
          onClick={handleUpload}
          disabled={!file || busy}
          className="min-h-8 px-3 text-xs"
        >
          {busy ? "Working..." : "Upload PDF"}
        </Button>
        {product.has_manual && (
          <Button
            variant="outline"
            onClick={handleRemove}
            disabled={busy}
            className="min-h-8 px-3 text-xs"
          >
            Remove PDF
          </Button>
        )}
      </div>
    </div>
  );
}
