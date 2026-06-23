"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import type { ProductListItem } from "@/types";

export default function ProductTile({ product }: { product: ProductListItem }) {
  return (
    <div className="w-full group relative">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="bg-stone h-64 md:h-80 relative overflow-hidden transition-opacity hover:opacity-90">
        </div>
      </Link>
      <button
        className="absolute top-[14rem] md:top-[18rem] right-4 icon-btn w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity z-10"
        aria-label={`Quick add ${product.name}`}
        onClick={(e) => {
          e.preventDefault();
          // handle quick add
        }}
      >
        <Plus size={16} aria-hidden="true" />
      </button>
      <div className="mt-3 flex items-start justify-between">
        <div>
          <p className="text-xs text-muted mb-1">T-Shirt</p> {/* Mocking Category */}
          <p className="text-sm font-medium">{product.name}</p>
        </div>
        <p className="text-sm font-medium">${product.base_price}</p>
      </div>
    </div>
  );
}
