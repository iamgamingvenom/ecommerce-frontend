"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, AlertCircle } from "lucide-react";
import type { ProductListItem, Product } from "@/types";
import { api } from "@/lib/api";

export default function InventoryAlerts({ products }: { products: ProductListItem[] }) {
  const [lowStockItems, setLowStockItems] = useState<any[]>([]);

  useEffect(() => {
    async function checkStock() {
      try {
        const fullProducts = await Promise.all(
          products.map(p => api.getProduct(p.slug).catch(() => null))
        );
        
        const items = fullProducts
          .filter((p): p is Product => p !== null)
          .flatMap(p => 
            p.variants
              .filter(v => v.stock_quantity <= 5)
              .map(v => ({
                productName: p.name,
                productSlug: p.slug,
                variantSize: v.size,
                variantColor: v.color,
                sku: v.sku,
                stock: v.stock_quantity
              }))
          )
          .sort((a, b) => a.stock - b.stock);
          
        setLowStockItems(items);
      } catch (err) {
        console.error(err);
      }
    }
    
    if (products.length > 0) {
      checkStock();
    } else {
      setLowStockItems([]);
    }
  }, [products]);

  if (lowStockItems.length === 0) {
    return null;
  }

  return (
    <div className="mb-10 bg-red-50 border border-red-200 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4 text-red-700">
        <AlertTriangle size={20} />
        <h3 className="font-display text-xl">LOW STOCK ALERTS</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {lowStockItems.map((item, i) => (
          <div key={i} className="flex items-center justify-between bg-white p-3 border border-red-100 rounded-sm">
            <div className="flex items-center gap-3">
              {item.stock === 0 ? (
                <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
              ) : (
                <span className="w-4 h-4 rounded-full bg-orange-400 flex-shrink-0" />
              )}
              <div>
                <p className="text-sm font-medium text-ink">
                  {item.productName} ({item.variantColor} - {item.variantSize})
                </p>
                <p className="text-xs text-muted">SKU: {item.sku}</p>
              </div>
            </div>
            <div className="text-right">
              <span className={`text-sm font-bold ${item.stock === 0 ? 'text-red-600' : 'text-orange-600'}`}>
                {item.stock} left
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
