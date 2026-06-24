"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";
import type { Product } from "@/types";
import ProductReviews from "./ProductReviews";
import WishlistButton from "./WishlistButton";

export default function ProductDetail({ product }: { product: Product }) {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState(product.variants[0]?.id ?? null);
  const [status, setStatus] = useState<"idle" | "loading" | "added" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const selected = product.variants.find((v) => v.id === selectedId) ?? product.variants[0] ?? null;
  const sizes = Array.from(new Set(product.variants.map((v) => v.size)));
  const colors = selected
    ? Array.from(
        new Set(
          product.variants
            .filter((variant) => variant.size === selected.size)
            .map((variant) => variant.color)
        )
      )
    : [];

  async function handleAddToCart() {
    if (!selected) return;

    setStatus("loading");
    setErrorMsg("");
    setSuccessMsg("");
    try {
      await api.addToCart(selected.id, 1);
      setStatus("added");
      setSuccessMsg("Added to cart.");
      window.dispatchEvent(new Event("cart-updated"));
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : "Something went wrong");
      setStatus("error");
    }
  }

  function handleSizeSelect(size: string) {
    const variant = product.variants.find((item) => item.size === size && item.stock_quantity > 0)
      ?? product.variants.find((item) => item.size === size)
      ?? null;

    if (!variant) return;

    setSelectedId(variant.id);
    setStatus("idle");
    setErrorMsg("");
    setSuccessMsg("");
  }

  function handleColorSelect(color: string) {
    if (!selected) return;

    const variant = product.variants.find(
      (item) => item.size === selected.size && item.color === color
    );

    if (!variant) return;

    setSelectedId(variant.id);
    setStatus("idle");
    setErrorMsg("");
    setSuccessMsg("");
  }

  return (
    <>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 py-10 pb-20">
      <div className="bg-stone aspect-square relative">
        {selected?.image_url && (
          <Image
            src={selected.image_url}
            alt={product.name}
            fill
            className="object-cover"
          />
        )}
      </div>

      <div>
        <h1 className="font-serif text-2xl mb-2">{product.name}</h1>
        <p className="text-base mb-6">
          GHS {selected?.price ?? product.base_price}
        </p>

        {product.description && (
          <p className="text-sm text-muted mb-8 leading-relaxed">{product.description}</p>
        )}

        {sizes.length > 0 && (
          <div className="mb-6">
            <p className="text-xs tracking-wide2 text-muted mb-2.5">SIZE</p>
            <div className="flex gap-2 flex-wrap">
              {sizes.map((size) => {
                const variant = product.variants.find((v) => v.size === size && v.color === selected?.color)
                  ?? product.variants.find((v) => v.size === size);
                const active = variant?.size === selected?.size;
                const outOfStock = variant ? variant.stock_quantity === 0 : false;
                
                return (
                  <button
                    key={size}
                    onClick={() => !outOfStock && handleSizeSelect(size)}
                    disabled={outOfStock}
                    className={`text-sm px-4 py-2 border relative overflow-hidden ${
                      active ? "border-ink bg-ink text-paper" : "border-line"
                    } ${outOfStock ? "opacity-50 cursor-not-allowed bg-stone" : "hover:border-ink transition-colors"}`}
                  >
                    {size}
                    {outOfStock && (
                      <span className="absolute top-1/2 left-0 w-full h-[1px] bg-ink/40 -rotate-12" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {colors.length > 1 && (
          <div className="mb-8">
            <p className="text-xs tracking-wide2 text-muted mb-2.5">COLOR</p>
            <div className="flex gap-2 flex-wrap">
              {colors.map((color) => {
                const variant = product.variants.find((v) => v.size === selected?.size && v.color === color);
                const active = color === selected?.color;
                const outOfStock = variant ? variant.stock_quantity === 0 : false;
                
                return (
                  <button
                    key={color}
                    onClick={() => !outOfStock && handleColorSelect(color)}
                    disabled={outOfStock}
                    className={`text-sm px-4 py-2 border relative overflow-hidden ${
                      active ? "border-ink bg-ink text-paper" : "border-line"
                    } ${outOfStock ? "opacity-50 cursor-not-allowed bg-stone" : "hover:border-ink transition-colors"}`}
                  >
                    {color}
                    {outOfStock && (
                      <span className="absolute top-1/2 left-0 w-full h-[1px] bg-ink/40 -rotate-12" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {selected ? (
          <p className="text-sm text-muted mb-4">
            {selected.color} / {selected.size}
          </p>
        ) : null}

        {selected && selected.stock_quantity === 0 ? (
          <p className="text-sm text-muted mb-4">Out of stock</p>
        ) : null}

        <div className="flex gap-4">
          <button
            onClick={handleAddToCart}
            disabled={!selected || selected.stock_quantity === 0 || status === "loading"}
            className="btn-primary flex-1 disabled:opacity-40"
          >
            {status === "loading" ? "Adding..." : status === "added" ? "Added to cart" : "Add to cart"}
          </button>
          
          <WishlistButton productId={product.id} />
        </div>

        {successMsg ? <p className="text-sm text-muted mt-3">{successMsg}</p> : null}

        {status === "error" && (
          <p className="text-sm text-red-700 mt-3">{errorMsg}</p>
        )}
      </div>
    </div>
    
    <ProductReviews productSlug={product.slug} productId={product.id} />
    </>
  );
}
