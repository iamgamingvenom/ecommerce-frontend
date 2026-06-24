"use client";

import { useState, useEffect } from "react";
import { api, ApiError } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";
import { Star } from "lucide-react";

export default function ProductReviews({ productSlug, productId }: { productSlug: string; productId: number }) {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadReviews();
  }, [productSlug]);

  async function loadReviews() {
    try {
      const data = await api.getReviews(productSlug);
      setReviews(data);
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) {
        // Backend changes not deployed yet, fail gracefully
        setReviews([]);
      } else {
        setError("Failed to load reviews");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isLoggedIn()) {
      setSubmitError("You must be logged in to review.");
      return;
    }
    
    setSubmitting(true);
    setSubmitError("");
    try {
      await api.createReview(productId, { rating, comment });
      setComment("");
      setRating(5);
      loadReviews();
    } catch (err) {
      setSubmitError(err instanceof ApiError ? err.message : "Failed to submit review");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <div className="py-8 animate-pulse text-muted">Loading reviews...</div>;

  return (
    <div className="mt-16 border-t border-line pt-12">
      <h2 className="font-display text-2xl mb-8">REVIEWS</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          {reviews.length === 0 ? (
            <p className="text-muted italic">No reviews yet. Be the first to review this product!</p>
          ) : (
            <div className="space-y-6">
              {reviews.map((r) => (
                <div key={r.id} className="border-b border-line pb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-medium text-sm">{r.user_name}</span>
                    <span className="text-xs text-muted">&middot;</span>
                    <span className="text-xs text-muted">{new Date(r.created_at).toLocaleDateString()}</span>
                  </div>
                  <div className="flex text-yellow-500 mb-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} size={14} fill={star <= r.rating ? "currentColor" : "none"} />
                    ))}
                  </div>
                  {r.comment && <p className="text-sm text-ink">{r.comment}</p>}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-paper border border-line p-6 rounded-sm self-start">
          <h3 className="font-medium text-lg mb-4">Write a Review</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-muted mb-2">RATING</label>
              <div className="flex gap-1 text-yellow-500">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="focus:outline-none"
                  >
                    <Star size={20} fill={star <= rating ? "currentColor" : "none"} />
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-xs text-muted mb-2">COMMENT (OPTIONAL)</label>
              <textarea
                className="w-full bg-transparent border border-line p-3 text-sm focus:border-ink outline-none resize-none"
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="What did you like or dislike?"
              />
            </div>

            {submitError && <p className="text-sm text-red-600">{submitError}</p>}

            <button type="submit" disabled={submitting} className="btn-primary w-full">
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
