"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";
import type { Cart } from "@/types";

export default function CartPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(true);
  const [error, setError] = useState("");
  const [updatingItemId, setUpdatingItemId] = useState<number | null>(null);

  useEffect(() => {
    setLoggedIn(isLoggedIn());
    api
      .getCart()
      .then((result) => {
        setCart(result);
        setError("");
      })
      .catch((err) => {
        setError(err instanceof ApiError ? err.message : "Failed to load cart");
      })
      .finally(() => setLoading(false));
  }, []);

  async function handleRemove(itemId: number) {
    setUpdatingItemId(itemId);
    setError("");
    try {
      const updated = await api.removeFromCart(itemId);
      setCart(updated);
      window.dispatchEvent(new Event("cart-updated"));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to remove item");
    } finally {
      setUpdatingItemId(null);
    }
  }

  async function handleIncrease(item: Cart["items"][number]) {
    setUpdatingItemId(item.id);
    setError("");
    try {
      const updated = await api.updateCartItemQuantity(item.id, item.quantity + 1);
      setCart(updated);
      window.dispatchEvent(new Event("cart-updated"));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to update quantity");
    } finally {
      setUpdatingItemId(null);
    }
  }

  async function handleDecrease(item: Cart["items"][number]) {
    setUpdatingItemId(item.id);
    setError("");
    try {
      const updated = await api.updateCartItemQuantity(item.id, item.quantity - 1);
      setCart(updated);
      window.dispatchEvent(new Event("cart-updated"));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to update quantity");
    } finally {
      setUpdatingItemId(null);
    }
  }

  if (loading) {
    return <p className="py-16 text-sm text-muted text-center">Loading cart...</p>;
  }

  const subtotal = cart ? parseFloat(cart.subtotal) : 0;

  return (
    <div className="py-10 pb-20 max-w-4xl mx-auto">
      <Link href="/products" className="inline-flex items-center text-sm mb-10 hover:opacity-60 transition-opacity">
        <ArrowLeft size={16} className="mr-2" /> Continue Shopping
      </Link>

      <h1 className="font-display text-4xl mb-10">YOUR CART</h1>

      {error && !cart && <p className="text-sm text-red-700 mb-6">{error}</p>}
      
      {!cart || cart.items.length === 0 ? (
        <div className="text-center py-20 border border-line bg-paper">
          <p className="text-lg text-muted mb-6">Your cart is currently empty.</p>
          <Link href="/products" className="btn bg-ink text-paper">Start Shopping</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-[1fr_320px] gap-10">
          <div className="space-y-6">
            <div className="hidden md:grid grid-cols-[1fr_100px_100px] gap-4 pb-4 border-b border-line text-xs font-bold uppercase tracking-wide text-muted">
              <div>Product</div>
              <div className="text-center">Quantity</div>
              <div className="text-right">Total</div>
            </div>

            {cart.items.map(item => (
              <div key={item.id} className="grid grid-cols-1 md:grid-cols-[1fr_100px_100px] gap-4 items-center py-4 border-b border-line/50">
                <div className="flex gap-4">
                  <div className="relative bg-stone w-24 h-32 shrink-0 overflow-hidden">
                    {item.image_url && (
                      <Image src={item.image_url} alt={item.product_name} fill className="object-cover mix-blend-multiply" />
                    )}
                  </div>
                  <div className="flex flex-col justify-center">
                    <Link href={`/products/${item.product_slug}`} className="text-base font-medium hover:underline mb-1">
                      {item.product_name}
                    </Link>
                    <p className="text-sm text-muted mb-2">{item.color} / {item.size}</p>
                    <button 
                      onClick={() => handleRemove(item.id)}
                      disabled={updatingItemId === item.id}
                      className="text-xs font-medium underline text-muted hover:text-ink disabled:opacity-40 text-left w-max"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="flex justify-center mt-4 md:mt-0">
                  <div className="flex items-center border border-line">
                    <button
                      onClick={() => handleDecrease(item)}
                      disabled={updatingItemId === item.id}
                      className="px-3 py-1 text-sm disabled:opacity-40 hover:bg-stone"
                    >
                      −
                    </button>
                    <span className="px-3 py-1 text-sm border-x border-line">{item.quantity}</span>
                    <button
                      onClick={() => handleIncrease(item)}
                      disabled={updatingItemId === item.id}
                      className="px-3 py-1 text-sm disabled:opacity-40 hover:bg-stone"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="text-right mt-2 md:mt-0">
                  <p className="text-base font-medium">${item.line_total}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-paper p-8 border border-line h-max sticky top-10">
            <h2 className="text-lg font-bold mb-6">ORDER SUMMARY</h2>
            
            <div className="space-y-4 text-sm mb-8">
              <div className="flex justify-between">
                <span className="text-muted">Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <p className="text-xs text-muted">Taxes and shipping calculated at checkout</p>
            </div>

            <Link href={loggedIn ? "/checkout" : "/login?next=/checkout"} className="btn bg-ink text-paper w-full flex justify-center gap-2">
              Proceed to Checkout <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
