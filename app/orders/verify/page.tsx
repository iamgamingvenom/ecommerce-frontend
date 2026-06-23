"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import type { Order } from "@/types";

import { Suspense } from "react";

function VerifyOrderContent() {
  const searchParams = useSearchParams();
  const reference = searchParams.get("reference");
  
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!reference) {
      setError("No payment reference found.");
      setLoading(false);
      return;
    }

    api.verifyOrder(reference)
      .then((verifiedOrder) => {
        setOrder(verifiedOrder);
        setError("");
      })
      .catch((err) => {
        setError(err instanceof ApiError ? err.message : "Failed to verify order payment");
      })
      .finally(() => setLoading(false));
  }, [reference]);

  return (
    <div className="py-20 flex justify-center items-center px-4">
      <div className="max-w-md w-full text-center">
        {loading ? (
          <div className="flex flex-col items-center">
            <Loader2 className="w-12 h-12 mb-4 animate-spin text-muted" />
            <h1 className="text-2xl font-display mb-2">Verifying Payment</h1>
            <p className="text-sm text-muted">Please wait while we confirm your transaction...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center">
            <XCircle className="w-16 h-16 mb-6 text-red-500" />
            <h1 className="text-3xl font-display mb-4">Payment Failed</h1>
            <p className="text-sm text-muted mb-8">{error}</p>
            <Link href="/cart" className="btn bg-ink text-paper px-8">
              Return to Checkout
            </Link>
          </div>
        ) : order ? (
          <div className="flex flex-col items-center">
            <CheckCircle className="w-16 h-16 mb-6 text-green-600" />
            <h1 className="text-3xl font-display mb-4">Payment Successful!</h1>
            <p className="text-sm text-muted mb-2">Thank you for your order.</p>
            <p className="text-sm font-medium mb-8">Order Reference: {reference}</p>
            
            <div className="space-y-4 w-full">
              <Link href="/products" className="btn bg-ink text-paper w-full">
                Continue Shopping
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default function VerifyOrderPage() {
  return (
    <Suspense fallback={<p className="py-20 text-center text-muted text-sm">Loading...</p>}>
      <VerifyOrderContent />
    </Suspense>
  );
}
