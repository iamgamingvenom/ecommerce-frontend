"use client";

import { useState, useEffect } from "react";
import { api, ApiError } from "@/lib/api";
import type { User, Order } from "@/types";

export default function ManageCustomers({ currentUser }: { currentUser: User | null }) {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState<number | null>(null);

  // Modal State
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    setLoading(true);
    api.getUsers()
      .then(setUsers)
      .catch((err) => setError(err instanceof ApiError ? err.message : "Failed to load users"))
      .finally(() => setLoading(false));
  };

  const handleToggleStatus = async (userId: number, currentStatus: boolean) => {
    if (userId === currentUser?.id) {
      alert("You cannot block yourself.");
      return;
    }
    setActionLoading(userId);
    try {
      await api.updateUserStatus(userId, !currentStatus);
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, is_active: !currentStatus } : u))
      );
    } catch (err) {
      alert(err instanceof ApiError ? err.message : "Failed to update status");
    } finally {
      setActionLoading(null);
    }
  };

  const handleViewOrders = async (user: User) => {
    setSelectedUser(user);
    setOrdersLoading(true);
    setOrders([]);
    try {
      const userOrders = await api.getUserOrders(user.id);
      setOrders(userOrders);
    } catch (err) {
      alert("Failed to load orders");
    } finally {
      setOrdersLoading(false);
    }
  };

  if (loading) return <p className="text-sm text-muted py-4">Loading customers...</p>;

  return (
    <div className="space-y-12">
      {error && <p className="text-sm text-red-700 bg-red-50 p-3 rounded">{error}</p>}

      <section>
        <h2 className="font-display text-2xl mb-4">CUSTOMERS</h2>
        <div className="border border-line rounded bg-paper divide-y divide-line overflow-hidden">
          {users.length === 0 && <p className="p-4 text-sm text-muted">No users found.</p>}
          {users.map((user) => (
            <div key={user.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-medium text-sm flex items-center gap-2">
                  {user.name} 
                  {user.is_admin && <span className="bg-ink text-paper text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest">Admin</span>}
                  {!user.is_active && <span className="bg-red-100 text-red-700 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest">Blocked</span>}
                </p>
                <p className="text-xs text-muted">{user.email}</p>
              </div>
              <div className="flex gap-3 text-sm">
                <button
                  onClick={() => handleViewOrders(user)}
                  className="text-muted hover:text-ink underline underline-offset-4"
                >
                  View Orders
                </button>
                {user.id !== currentUser?.id && (
                  <button
                    onClick={() => handleToggleStatus(user.id, user.is_active)}
                    disabled={actionLoading === user.id}
                    className={`${user.is_active ? 'text-red-600 hover:text-red-800' : 'text-green-600 hover:text-green-800'} disabled:opacity-50 font-medium`}
                  >
                    {actionLoading === user.id ? "..." : user.is_active ? "Block User" : "Unblock User"}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Orders Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-ink/20 backdrop-blur-sm flex items-center justify-center p-4 z-50" onClick={() => setSelectedUser(null)}>
          <div className="bg-paper border border-line p-6 max-w-lg w-full rounded shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="font-display text-xl">{selectedUser.name}'s Orders</h3>
                <p className="text-xs text-muted">{selectedUser.email}</p>
              </div>
              <button onClick={() => setSelectedUser(null)} className="text-muted hover:text-ink text-xl leading-none">&times;</button>
            </div>

            {ordersLoading ? (
              <p className="text-sm text-muted">Loading orders...</p>
            ) : orders.length === 0 ? (
              <p className="text-sm text-muted">This customer hasn't placed any orders yet.</p>
            ) : (
              <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                {orders.map((order) => (
                  <div key={order.id} className="border border-line rounded p-4 text-sm">
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">Order #{order.id}</span>
                      <span className="uppercase tracking-widest text-xs border border-line px-2 rounded-full bg-stone">{order.status}</span>
                    </div>
                    <p className="text-muted text-xs mb-1">Date: {new Date(order.created_at).toLocaleDateString()}</p>
                    <p className="font-medium mt-3 text-right text-lg">${order.total_amount.toFixed(2)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
