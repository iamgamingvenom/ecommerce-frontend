"use client";

import { useEffect, useState } from "react";
import { api, ApiError } from "@/lib/api";
import { Package, User as UserIcon, Clock, CheckCircle, Truck, XCircle, Search } from "lucide-react";
import type { Order } from "@/types";

export default function ManageOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState<number | null>(null);

  useEffect(() => {
    loadOrders();
  }, []);

  async function loadOrders() {
    setLoading(true);
    try {
      const data = await api.listAdminOrders();
      setOrders(data);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to load orders");
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(orderId: number, status: string) {
    setUpdating(orderId);
    try {
      await api.updateOrderStatus(orderId, status);
      // Optimistic update
      setOrders(orders.map(o => o.id === orderId ? { ...o, status } as Order : o));
    } catch (err) {
      alert("Failed to update status");
    } finally {
      setUpdating(null);
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock size={14} className="text-stone-500" />;
      case "paid": return <CheckCircle size={14} className="text-green-600" />;
      case "processing": return <Package size={14} className="text-blue-500" />;
      case "shipped": return <Truck size={14} className="text-purple-600" />;
      case "delivered": return <CheckCircle size={14} className="text-ink" />;
      case "cancelled": return <XCircle size={14} className="text-red-500" />;
      default: return <Clock size={14} />;
    }
  };

  if (loading) return <div className="animate-pulse">Loading orders...</div>;
  if (error) return <div className="text-red-600">Error: {error}</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-display text-2xl">Orders ({orders.length})</h2>
      </div>

      <div className="bg-paper border border-line overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-stone text-xs tracking-wider uppercase text-muted border-b border-line">
            <tr>
              <th className="px-4 py-3 font-medium">Order ID</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Customer ID</th>
              <th className="px-4 py-3 font-medium">Items</th>
              <th className="px-4 py-3 font-medium">Total</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-stone/50 transition-colors">
                <td className="px-4 py-4 font-medium">#{order.id}</td>
                <td className="px-4 py-4 text-muted">
                  {new Date(order.created_at).toLocaleDateString()}
                </td>
                <td className="px-4 py-4">User #{order.user_id}</td>
                <td className="px-4 py-4 text-muted">
                  {order.items?.reduce((acc, item) => acc + item.quantity, 0) || 0} items
                </td>
                <td className="px-4 py-4 font-medium">
                  GHS {order.total_amount.toFixed(2)}
                </td>
                <td className="px-4 py-4">
                  <span className="flex items-center gap-1.5 capitalize text-xs font-semibold">
                    {getStatusIcon(order.status)}
                    {order.status}
                  </span>
                </td>
                <td className="px-4 py-4 text-right">
                  <select 
                    value={order.status}
                    onChange={(e) => updateStatus(order.id, e.target.value)}
                    disabled={updating === order.id}
                    className="text-xs border border-line bg-transparent px-2 py-1 rounded outline-none focus:border-ink cursor-pointer"
                  >
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-muted">
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
