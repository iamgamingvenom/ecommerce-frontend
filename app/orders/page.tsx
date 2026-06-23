"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Package, Clock, CheckCircle, Truck, XCircle, ArrowRight } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";
import type { Order } from "@/types";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isLoggedIn()) {
      setLoggedIn(false);
      setLoading(false);
      return;
    }

    api.listOrders()
      .then((data) => {
        setOrders(data);
        setError("");
      })
      .catch((err) => {
        setError(err instanceof ApiError ? err.message : "Failed to load orders");
      })
      .finally(() => setLoading(false));
  }, []);

  if (!loggedIn) {
    return (
      <div className="py-20 text-center">
        <Package className="w-12 h-12 mx-auto text-muted mb-4" />
        <h1 className="text-2xl font-display mb-4">YOUR ORDERS</h1>
        <p className="text-sm text-muted mb-6">Log in to view your order history.</p>
        <Link href="/login" className="btn bg-ink text-paper">Log in</Link>
      </div>
    );
  }

  if (loading) {
    return <p className="py-20 text-sm text-muted text-center">Loading orders...</p>;
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="w-4 h-4 text-orange-500" />;
      case "paid": return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "processing": return <Package className="w-4 h-4 text-blue-500" />;
      case "shipped": return <Truck className="w-4 h-4 text-purple-500" />;
      case "delivered": return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "cancelled": return <XCircle className="w-4 h-4 text-red-500" />;
      default: return null;
    }
  };

  return (
    <div className="py-16 max-w-4xl mx-auto px-4">
      <h1 className="font-display text-4xl mb-10">ORDER HISTORY</h1>
      
      {error ? (
        <p className="text-sm text-red-700 bg-red-50 p-4 rounded">{error}</p>
      ) : orders.length === 0 ? (
        <div className="text-center py-16 border border-line bg-paper rounded">
          <Package className="w-12 h-12 mx-auto text-muted mb-4" />
          <p className="text-sm text-muted mb-6">You haven't placed any orders yet.</p>
          <Link href="/products" className="btn bg-ink text-paper">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-8">
          {orders.map((order) => (
            <div key={order.id} className="border border-line rounded bg-paper overflow-hidden">
              <div className="bg-stone/30 p-4 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="grid grid-cols-2 sm:flex sm:gap-12 gap-y-4 text-sm">
                  <div>
                    <p className="text-muted text-xs uppercase tracking-wider mb-1">Order Placed</p>
                    <p className="font-medium">{new Date(order.created_at).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-muted text-xs uppercase tracking-wider mb-1">Total</p>
                    <p className="font-medium">${Number(order.total_amount).toFixed(2)}</p>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <p className="text-muted text-xs uppercase tracking-wider mb-1">Order #</p>
                    <p className="font-medium">{order.id}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-paper border border-line rounded-full text-sm font-medium capitalize">
                  {getStatusIcon(order.status)}
                  {order.status}
                </div>
              </div>
              
              <div className="p-4 sm:p-6">
                <h3 className="text-sm font-bold mb-4 uppercase tracking-wider">Items</h3>
                <div className="space-y-4">
                  {order.items?.map((item) => (
                    <div key={item.id} className="flex justify-between items-center text-sm border-b border-line pb-4 last:border-0 last:pb-0">
                      <div className="flex flex-col">
                        <span className="font-medium">Product Variant #{item.variant_id}</span>
                        <span className="text-muted text-xs">Qty: {item.quantity}</span>
                      </div>
                      <span className="font-medium">${Number(item.unit_price).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
