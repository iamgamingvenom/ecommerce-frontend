"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";
import type { Cart, Address } from "@/types";

export default function CheckoutPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("INFORMATION");

  // Checkout State
  const [address, setAddress] = useState<Address | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "United States",
    region: "",
    line1: "",
    city: "",
    zip: "",
  });

  useEffect(() => {
    if (!isLoggedIn()) {
      setLoggedIn(false);
      setLoading(false);
      return;
    }
    
    // Load cart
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

    // Load addresses
    api
      .getAddresses()
      .then((addrs) => {
        if (addrs.length > 0) {
          const def = addrs.find(a => a.is_default) || addrs[0];
          setAddress(def);
          // Pre-fill form if possible
          setForm(prev => ({
            ...prev,
            line1: def.line1,
            city: def.city,
            region: def.region,
            phone: def.phone,
          }));
        }
      })
      .catch(() => {});
  }, []);

  async function handleInformationSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setIsProcessing(true);
    try {
      const newAddress = await api.createAddress({
        line1: form.line1,
        city: form.city,
        region: form.region,
        phone: form.phone,
        is_default: true,
      });
      setAddress(newAddress);
      setActiveTab("SHIPPING");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to save address");
    } finally {
      setIsProcessing(false);
    }
  }

  async function handlePayment() {
    if (!address) {
      setError("Please provide a shipping address first");
      setActiveTab("INFORMATION");
      return;
    }
    setError("");
    setIsProcessing(true);
    try {
      const res = await api.createOrder(address.id);
      window.open(res.authorization_url, "_blank");
      setIsProcessing(false);
      setActiveTab("WAITING");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to initialize payment");
      setIsProcessing(false);
    }
  }

  if (!loggedIn) {
    return (
      <div className="py-16 text-center">
        <p className="text-sm text-muted mb-4">Log in to check out.</p>
        <Link href="/login" className="btn bg-ink text-paper">Log in</Link>
      </div>
    );
  }

  if (loading) {
    return <p className="py-16 text-sm text-muted text-center">Loading checkout...</p>;
  }

  const shippingFee = activeTab !== "INFORMATION" ? 10.0 : 0;
  const subtotal = cart ? parseFloat(cart.subtotal) : 0;
  const total = subtotal + shippingFee;

  return (
    <div className="py-10 pb-20">
      <Link href="/cart" className="inline-flex items-center text-sm mb-10 hover:opacity-60 transition-opacity">
        <ArrowLeft size={16} className="mr-2" /> Back to cart
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16">
        {/* Left Column: Form */}
        <div>
          <h1 className="font-display text-4xl mb-8">CHECKOUT</h1>
          
          <div className="flex gap-8 border-b border-line mb-8">
            {['INFORMATION', 'SHIPPING', 'PAYMENT'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm tracking-wide2 font-medium ${activeTab === tab ? 'text-ink border-b-2 border-ink' : 'text-muted hover:text-ink'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === 'INFORMATION' && (
            <form onSubmit={handleInformationSubmit} className="space-y-10">
              <section>
                <h2 className="text-sm font-bold mb-4">CONTACT INFO</h2>
                <div className="space-y-4">
                  <input type="email" placeholder="Email" required value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className="input bg-paper" />
                  <input type="tel" placeholder="Phone" required value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} className="input bg-paper" />
                </div>
              </section>

              <section>
                <h2 className="text-sm font-bold mb-4">SHIPPING ADDRESS</h2>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input type="text" placeholder="First Name" required value={form.firstName} onChange={(e) => setForm({...form, firstName: e.target.value})} className="input bg-paper" />
                  <input type="text" placeholder="Last Name" required value={form.lastName} onChange={(e) => setForm({...form, lastName: e.target.value})} className="input bg-paper" />
                </div>
                <div className="space-y-4">
                  <div className="relative">
                    <select className="input bg-paper appearance-none w-full" value={form.country} onChange={(e) => setForm({...form, country: e.target.value})}>
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>Canada</option>
                      <option>Ghana</option>
                      <option>Nigeria</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
                  </div>
                  <input type="text" placeholder="State / Region" required value={form.region} onChange={(e) => setForm({...form, region: e.target.value})} className="input bg-paper" />
                  <input type="text" placeholder="Address" required value={form.line1} onChange={(e) => setForm({...form, line1: e.target.value})} className="input bg-paper" />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="City" required value={form.city} onChange={(e) => setForm({...form, city: e.target.value})} className="input bg-paper" />
                    <input type="text" placeholder="Postal Code" required value={form.zip} onChange={(e) => setForm({...form, zip: e.target.value})} className="input bg-paper" />
                  </div>
                </div>
              </section>

              <div className="flex justify-end">
                <button type="submit" disabled={isProcessing} className="btn bg-stone text-ink hover:bg-line w-1/3 flex justify-between px-6 disabled:opacity-50">
                  {isProcessing ? "Saving..." : "Shipping"} <ArrowRight size={16} />
                </button>
              </div>
            </form>
          )}

          {activeTab === 'SHIPPING' && (
            <div className="space-y-10">
              <section className="border border-line rounded p-4 text-sm">
                <div className="flex justify-between border-b border-line pb-4 mb-4">
                  <span className="text-muted">Contact</span>
                  <span>{form.email || address?.phone}</span>
                  <button onClick={() => setActiveTab('INFORMATION')} className="text-muted hover:text-ink text-xs underline">Change</button>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Ship to</span>
                  <span>{address ? `${address.line1}, ${address.city}, ${address.region}` : form.line1}</span>
                  <button onClick={() => setActiveTab('INFORMATION')} className="text-muted hover:text-ink text-xs underline">Change</button>
                </div>
              </section>

              <section>
                <h2 className="text-sm font-bold mb-4">SHIPPING METHOD</h2>
                <div className="border border-line rounded p-4 flex justify-between items-center bg-stone/20">
                  <div className="flex items-center gap-3">
                    <input type="radio" checked readOnly className="accent-ink" />
                    <span>Standard Shipping</span>
                  </div>
                  <span className="font-medium">$10.00</span>
                </div>
              </section>

              <div className="flex justify-end">
                <button onClick={() => setActiveTab('PAYMENT')} className="btn bg-stone text-ink hover:bg-line w-1/3 flex justify-between px-6">
                  Payment <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {activeTab === 'PAYMENT' && (
            <div className="space-y-10">
              <section className="border border-line rounded p-4 text-sm">
                <div className="flex justify-between border-b border-line pb-4 mb-4">
                  <span className="text-muted">Contact</span>
                  <span>{form.email || address?.phone}</span>
                </div>
                <div className="flex justify-between border-b border-line pb-4 mb-4">
                  <span className="text-muted">Ship to</span>
                  <span>{address ? `${address.line1}, ${address.city}, ${address.region}` : form.line1}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Method</span>
                  <span>Standard Shipping - $10.00</span>
                </div>
              </section>

              <section>
                <h2 className="text-sm font-bold mb-4">PAYMENT</h2>
                <p className="text-sm text-muted mb-6">All transactions are secure and encrypted.</p>
                <div className="border border-line rounded p-6 bg-stone/20 text-center">
                  <p className="mb-4 text-sm font-medium">Pay securely using Paystack.</p>
                  <button 
                    onClick={handlePayment} 
                    disabled={isProcessing}
                    className="btn bg-ink text-paper w-full max-w-xs mx-auto disabled:opacity-50"
                  >
                    {isProcessing ? "Processing..." : "Pay with Paystack"}
                  </button>
                </div>
              </section>
            </div>
          )}

          {activeTab === 'WAITING' && (
            <div className="space-y-10 text-center py-10">
              <h2 className="text-3xl font-display mb-4">Waiting for Payment</h2>
              <p className="text-sm text-muted mb-8 max-w-sm mx-auto">
                We've opened Paystack's secure checkout in a new window. Once you've completed the payment there, click below to view your order!
              </p>
              <Link href="/orders" className="btn bg-ink text-paper w-full max-w-xs mx-auto">
                View My Orders
              </Link>
            </div>
          )}
        </div>

        {/* Right Column: Order Summary */}
        <div className="bg-paper p-8 border border-line h-max sticky top-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-bold">ORDER SUMMARY</h2>
            <span className="text-sm text-muted">({cart?.items.length || 0})</span>
          </div>

          {error && !cart ? (
            <p className="text-sm text-red-700">{error}</p>
          ) : !cart || cart.items.length === 0 ? (
            <p className="text-sm text-muted">Your cart is empty.</p>
          ) : (
            <>
              <div className="space-y-6 mb-8 max-h-[40vh] overflow-y-auto pr-2">
                {cart.items.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative bg-stone w-16 h-20 shrink-0 overflow-hidden">
                      {item.image_url && (
                        <Image src={item.image_url} alt={item.product_name} fill className="object-cover mix-blend-multiply" />
                      )}
                      <span className="absolute -top-2 -right-2 w-5 h-5 bg-ink text-paper text-[10px] flex items-center justify-center rounded-full z-10">{item.quantity}</span>
                    </div>
                    <div className="flex-1 flex flex-col justify-center py-1">
                      <p className="text-sm font-medium leading-tight mb-1">{item.product_name}</p>
                      <p className="text-xs text-muted mb-2">{item.color} / {item.size}</p>
                      <p className="text-sm font-medium">${item.line_total}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-line text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pb-4">
                  <span className="text-muted">Shipping</span>
                  <span className="text-muted">{activeTab === 'INFORMATION' ? 'Calculated at next step' : `$${shippingFee.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between pt-4 border-t border-ink">
                  <span className="font-bold">Total</span>
                  <span className="font-bold">${total.toFixed(2)}</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
