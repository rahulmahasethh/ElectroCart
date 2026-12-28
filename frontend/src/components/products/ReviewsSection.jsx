import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../ui/Card";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../hooks/useToast";
import {
  deleteProductReview,
  getProductReviews,
  saveProductReview,
} from "../../api/reviews";

export default function ReviewsSection({ productId }) {
  const { user, isAdmin } = useAuth();
  const toast = useToast();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);

  async function loadReviews() {
    try {
      const data = await getProductReviews(productId);
      setReviews(data.reviews || []);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let ignore = false;
    getProductReviews(productId)
      .then((data) => {
        if (!ignore) setReviews(data.reviews || []);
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
  }, [productId]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (comment.trim().length < 5) {
      setError("Please write at least 5 characters for your review.");
      return;
    }

    setBusy(true);
    setError("");
    try {
      await saveProductReview(productId, {
        rating: Number(rating),
        comment: comment.trim(),
      });
      setComment("");
      setRating(5);
      await loadReviews();
      toast("Your review has been saved.");
    } catch (err) {
      setError(err.message);
      toast(err.message, "error");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(reviewId) {
    try {
      await deleteProductReview(productId, reviewId);
      setReviews((prev) => prev.filter((r) => r.id !== reviewId));
      toast("Review deleted.", "info");
    } catch (err) {
      toast(err.message, "error");
    }
  }

  return (
    <Card className="mt-8">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-xl font-bold text-navy-900">Customer Reviews</h2>
        <span className="text-sm font-medium text-slate-500">
          {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
        </span>
      </div>

      <div className="mt-4">
        <Alert type="error">{error}</Alert>
      </div>

      {user ? (
        <form
          onSubmit={handleSubmit}
          className="mt-4 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
        >
          <p className="text-sm font-semibold text-navy-900">
            Write or update your review
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <label
              htmlFor="review-rating"
              className="text-xs font-semibold text-slate-600"
            >
              Rating
            </label>
            <select
              id="review-rating"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-navy-900 focus:border-brand-600 focus:outline-none"
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} {"★".repeat(n)}
                </option>
              ))}
            </select>
          </div>
          <textarea
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your honest experience with this product..."
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-600 focus:outline-none"
          />
          <div>
            <Button type="submit" disabled={busy}>
              {busy ? "Saving..." : "Submit Review"}
            </Button>
          </div>
        </form>
      ) : (
        <p className="mt-4 text-sm text-slate-600">
          <Link to="/login" className="font-semibold text-brand-700 hover:underline">
            Log in
          </Link>{" "}
          to leave a review for this product.
        </p>
      )}

      <div className="mt-6 flex flex-col gap-4">
        {loading && (
          <p className="text-sm text-slate-500">Loading reviews...</p>
        )}
        {!loading && reviews.length === 0 && (
          <p className="text-sm text-slate-500">
            No customer reviews yet. Be the first to review!
          </p>
        )}
        {reviews.map((review) => {
          const canDelete = isAdmin || user?.id === review.user_id;
          return (
            <div
              key={review.id}
              className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 last:border-b-0 last:pb-0"
            >
              <div className="flex items-start gap-3">
                <Avatar
                  user={{
                    name: review.author_name,
                    avatar_path: review.author_avatar,
                  }}
                  size="sm"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-navy-900">
                      {review.author_name}
                    </p>
                    <span className="text-xs font-bold text-amber-500">
                      {"★".repeat(review.rating)}
                      <span className="text-slate-300">
                        {"★".repeat(5 - review.rating)}
                      </span>
                    </span>
                    <span className="text-xs text-slate-400">
                      {new Date(review.updated_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-700">{review.comment}</p>
                </div>
              </div>
              {canDelete && (
                <button
                  type="button"
                  onClick={() => handleDelete(review.id)}
                  className="shrink-0 cursor-pointer text-xs font-semibold text-red-600 hover:underline"
                >
                  Delete
                </button>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
