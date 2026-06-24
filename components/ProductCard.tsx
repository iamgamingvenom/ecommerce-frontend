"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { ProductListItem } from "@/types";
import WishlistButton from "./WishlistButton";

export default function ProductCard({ product }: { product: ProductListItem }) {
  return (
    <div className="w-full group relative">
      <WishlistButton productId={product.id} variant="icon" />
      <Link href={`/products/${product.slug}`} className="block">
        <div className="bg-stone h-64 md:h-80 relative overflow-hidden transition-opacity hover:opacity-90">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              className="object-cover mix-blend-multiply"
            />
          ) : null}
        </div>
      </Link>
      <button
        className="absolute top-[14rem] md:top-[18rem] right-4 icon-btn w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity z-10"
        aria-label={`View ${product.name}`}
        onClick={(e) => {
          e.preventDefault();
          window.location.href = `/products/${product.slug}`;
        }}
      >
        <Plus size={16} aria-hidden="true" />
      </button>
      <div className="mt-3 flex items-start justify-between">
        <div>
          <p className="text-xs text-muted mb-1">{product.category_name || "T-Shirt"}</p>
          <p className="text-sm font-medium">{product.name}</p>
        </div>
        <p className="text-sm font-medium">${product.base_price}</p>
      </div>
    </div>
  );
}
