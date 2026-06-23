"use client";

import { useEffect, useState } from "react";
import { X, Loader2, Save, Plus, Trash2, Edit2, Check } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import type { Category, ProductListItem, Variant } from "@/types";
import MediaPickerModal from "./MediaPickerModal";

interface EditProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  productItem: ProductListItem | null;
  categories: Category[];
  onSave: () => void;
}

interface VariantState extends Variant {
  saving?: boolean;
  error?: string;
  success?: boolean;
}

export default function EditProductModal({
  isOpen,
  onClose,
  productItem,
  categories,
  onSave,
}: EditProductModalProps) {
  // Product Form State
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [basePrice, setBasePrice] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [isActive, setIsActive] = useState(true);

  // Variants State
  const [variants, setVariants] = useState<VariantState[]>([]);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [savingProduct, setSavingProduct] = useState(false);
  const [productError, setProductError] = useState("");
  const [productSuccess, setProductSuccess] = useState("");

  // Media Picker targeting state
  const [pickerTarget, setPickerTarget] = useState<number | "new" | null>(null);

  // New Variant Form State
  const [showAddVariant, setShowAddVariant] = useState(false);
  const [newSize, setNewSize] = useState("");
  const [newColor, setNewColor] = useState("");
  const [newSku, setNewSku] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newStock, setNewStock] = useState("0");
  const [newImageUrl, setNewImageUrl] = useState("");
  const [addingVariant, setAddingVariant] = useState(false);
  const [variantError, setVariantError] = useState("");

  const loadProductDetails = async (productSlug: string) => {
    setLoadingDetails(true);
    setProductError("");
    try {
      const details = await api.getProduct(productSlug);
      setName(details.name);
      setSlug(details.slug);
      setDescription(details.description || "");
      setBasePrice(details.base_price);
      setCategoryId(String(productItem?.category_id || ""));
      setIsActive(details.is_active);
      setVariants(details.variants || []);
    } catch (err) {
      setProductError(err instanceof ApiError ? err.message : "Failed to load product details");
    } finally {
      setLoadingDetails(false);
    }
  };

  useEffect(() => {
    if (isOpen && productItem) {
      loadProductDetails(productItem.slug);
      setProductError("");
      setProductSuccess("");
      setShowAddVariant(false);
      resetNewVariantForm();
    }
  }, [isOpen, productItem]);

  const resetNewVariantForm = () => {
    setNewSize("");
    setNewColor("");
    setNewSku("");
    setNewPrice("");
    setNewStock("0");
    setNewImageUrl("");
    setVariantError("");
  };

  if (!isOpen || !productItem) return null;

  // Handle Product Details Update
  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProduct(true);
    setProductError("");
    setProductSuccess("");

    try {
      await api.updateProduct(productItem.id, {
        name,
        slug,
        description: description || undefined,
        base_price: basePrice,
        category_id: Number(categoryId),
        is_active: isActive,
      });
      setProductSuccess("Product details updated successfully!");
      onSave(); // Refresh parent listings
    } catch (err) {
      setProductError(err instanceof ApiError ? err.message : "Failed to update product details");
    } finally {
      setSavingProduct(false);
    }
  };

  // Handle Variant Field Edit locally
  const handleVariantFieldChange = (id: number, field: keyof VariantState, value: any) => {
    setVariants((prev) =>
      prev.map((v) => (v.id === id ? { ...v, [field]: value, success: false } : v))
    );
  };

  // Save Variant Update to API
  const handleSaveVariant = async (v: VariantState) => {
    setVariants((prev) => prev.map((item) => (item.id === v.id ? { ...item, saving: true, error: "" } : item)));
    try {
      await api.updateVariant(v.id, {
        size: v.size,
        color: v.color,
        sku: v.sku,
        price: v.price,
        stock_quantity: v.stock_quantity,
        image_url: v.image_url || undefined,
      });
      setVariants((prev) =>
        prev.map((item) => (item.id === v.id ? { ...item, saving: false, success: true } : item))
      );
      setTimeout(() => {
        setVariants((prev) =>
          prev.map((item) => (item.id === v.id ? { ...item, success: false } : item))
        );
      }, 3000);
      onSave(); // Refresh parent listing image
    } catch (err) {
      setVariants((prev) =>
        prev.map((item) => (
          item.id === v.id
            ? { ...item, saving: false, error: err instanceof ApiError ? err.message : "Failed to save" }
            : item
        ))
      );
    }
  };

  // Delete Variant
  const handleDeleteVariant = async (variantId: number) => {
    if (!confirm("Are you sure you want to delete this variant?")) return;
    try {
      await api.deleteVariant(variantId);
      setVariants((prev) => prev.filter((v) => v.id !== variantId));
      onSave();
    } catch (err) {
      alert(err instanceof ApiError ? err.message : "Failed to delete variant");
    }
  };

  // Create New Variant
  const handleAddVariantSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddingVariant(true);
    setVariantError("");
    try {
      await api.createVariant(productItem.id, {
        size: newSize,
        color: newColor,
        sku: newSku,
        price: newPrice,
        stock_quantity: Number(newStock),
        image_url: newImageUrl || undefined,
      });
      resetNewVariantForm();
      setShowAddVariant(false);
      // Reload product details to fetch list of variants
      await loadProductDetails(slug || productItem.slug);
      onSave();
    } catch (err) {
      setVariantError(err instanceof ApiError ? err.message : "Failed to add variant");
    } finally {
      setAddingVariant(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-paper border border-line w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-6 border-b border-line flex items-center justify-between bg-cream/40">
          <div>
            <h2 className="font-display text-2xl uppercase tracking-wide2">Edit Product</h2>
            <p className="text-xs text-muted mt-0.5">ID: {productItem.id} &middot; Current Slug: {productItem.slug}</p>
          </div>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-stone rounded transition-colors text-muted hover:text-ink"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 min-h-0">
          {loadingDetails ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="animate-spin text-muted h-8 w-8 mb-2" />
              <span className="text-sm text-muted">Loading product specifications...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Product Info Section */}
              <div className="lg:col-span-5 space-y-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted border-b border-line pb-2">
                  Product Details
                </h3>

                <form onSubmit={handleProductSubmit} className="space-y-4">
                  {productSuccess && (
                    <div className="text-xs font-semibold text-green-800 bg-green-50 border border-green-200 p-3 rounded">
                      {productSuccess}
                    </div>
                  )}
                  {productError && (
                    <div className="text-xs font-semibold text-red-800 bg-red-50 border border-red-200 p-3 rounded">
                      {productError}
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted">Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="input"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted">Slug</label>
                    <input
                      type="text"
                      required
                      value={slug}
                      onChange={(e) => setSlug(e.target.value)}
                      className="input"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold uppercase tracking-wider text-muted">Base Price ($)</label>
                      <input
                        type="text"
                        required
                        value={basePrice}
                        onChange={(e) => setBasePrice(e.target.value)}
                        className="input"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold uppercase tracking-wider text-muted">Category</label>
                      <select
                        required
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                        className="input"
                      >
                        <option value="">Select Category</option>
                        {categories.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted">Description</label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={4}
                      className="input resize-y"
                    />
                  </div>

                  <div className="flex items-center justify-between border border-line rounded p-3 bg-stone/10">
                    <div className="space-y-0.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-ink block">Product Visibility</span>
                      <span className="text-[10px] text-muted block">Invisibile products are hidden from search and catalog</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={isActive}
                      onChange={(e) => setIsActive(e.target.checked)}
                      className="h-4 w-4 border-line rounded text-ink focus:ring-ink"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={savingProduct}
                    className="btn-primary w-full text-xs py-2.5 flex items-center justify-center gap-1.5 uppercase tracking-wider"
                  >
                    {savingProduct ? (
                      <>
                        <Loader2 className="animate-spin h-3.5 w-3.5" />
                        Saving Details...
                      </>
                    ) : (
                      <>
                        Update Details <Save size={12} />
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Product Variants Section */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex justify-between items-center border-b border-line pb-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted">
                    Inventory & Variants ({variants.length})
                  </h3>
                  <button
                    onClick={() => setShowAddVariant(!showAddVariant)}
                    className="text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 hover:underline text-ink"
                  >
                    <Plus size={12} /> Add Variant
                  </button>
                </div>

                {/* Add Variant Form */}
                {showAddVariant && (
                  <form onSubmit={handleAddVariantSubmit} className="bg-stone/10 border border-line rounded p-4 space-y-4 animate-in slide-in-from-top-3 duration-200">
                    <h4 className="text-xs font-semibold uppercase tracking-wider border-b border-line/50 pb-1.5">New Variant Details</h4>
                    
                    {variantError && (
                      <div className="text-[11px] font-semibold text-red-800 bg-red-50 p-2 rounded">
                        {variantError}
                      </div>
                    )}

                    <div className="grid grid-cols-3 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold uppercase tracking-wider text-muted">Size</label>
                        <input
                          type="text"
                          required
                          value={newSize}
                          onChange={(e) => setNewSize(e.target.value)}
                          placeholder="e.g. M"
                          className="input px-2.5 py-1.5 text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold uppercase tracking-wider text-muted">Color</label>
                        <input
                          type="text"
                          required
                          value={newColor}
                          onChange={(e) => setNewColor(e.target.value)}
                          placeholder="e.g. Black"
                          className="input px-2.5 py-1.5 text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold uppercase tracking-wider text-muted">SKU</label>
                        <input
                          type="text"
                          required
                          value={newSku}
                          onChange={(e) => setNewSku(e.target.value)}
                          placeholder="unique SKU"
                          className="input px-2.5 py-1.5 text-xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold uppercase tracking-wider text-muted">Price ($)</label>
                        <input
                          type="text"
                          required
                          value={newPrice}
                          onChange={(e) => setNewPrice(e.target.value)}
                          placeholder="e.g. 480.00"
                          className="input px-2.5 py-1.5 text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold uppercase tracking-wider text-muted">Stock Quantity</label>
                        <input
                          type="number"
                          required
                          min={0}
                          value={newStock}
                          onChange={(e) => setNewStock(e.target.value)}
                          className="input px-2.5 py-1.5 text-xs"
                        />
                      </div>
                    </div>

                    {/* Image Selector for new variant */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold uppercase tracking-wider text-muted block">Variant Image</label>
                      <div className="flex gap-3 items-center">
                        {newImageUrl ? (
                          <div className="relative w-12 h-12 border border-line bg-stone/20 rounded overflow-hidden">
                            <img src={newImageUrl} alt="New Variant Preview" className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={() => setNewImageUrl("")}
                              className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-[8px] uppercase font-bold"
                            >
                              Clear
                            </button>
                          </div>
                        ) : (
                          <div className="w-12 h-12 border border-dashed border-line bg-cream flex items-center justify-center rounded text-[9px] text-muted text-center leading-none">
                            No Image
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() => setPickerTarget("new")}
                          className="btn-outline text-[10px] px-3 py-1.5 h-auto"
                        >
                          Select Image
                        </button>
                      </div>
                    </div>

                    <div className="flex gap-2 justify-end pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          resetNewVariantForm();
                          setShowAddVariant(false);
                        }}
                        className="btn-outline text-[10px] px-3 py-1.5 h-auto"
                        disabled={addingVariant}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="btn-primary text-[10px] px-3 py-1.5 h-auto flex items-center gap-1"
                        disabled={addingVariant}
                      >
                        {addingVariant ? (
                          <>
                            <Loader2 className="animate-spin h-3 w-3" />
                            Adding...
                          </>
                        ) : (
                          <>
                            Save Variant <Save size={10} />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}

                {/* Variants List */}
                <div className="space-y-4">
                  {variants.length === 0 ? (
                    <p className="text-xs text-muted bg-stone/10 p-4 rounded text-center">No variants available for this product.</p>
                  ) : (
                    variants.map((v) => (
                      <div key={v.id} className="border border-line rounded bg-paper p-4 space-y-3 shadow-xs relative">
                        {v.error && (
                          <div className="text-[10px] font-semibold text-red-800 bg-red-50 p-2 rounded">
                            {v.error}
                          </div>
                        )}
                        
                        {/* Variant Editing Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 items-end">
                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold uppercase tracking-wider text-muted">Size</label>
                            <input
                              type="text"
                              value={v.size}
                              onChange={(e) => handleVariantFieldChange(v.id, "size", e.target.value)}
                              className="input px-2 py-1 text-xs"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold uppercase tracking-wider text-muted">Color</label>
                            <input
                              type="text"
                              value={v.color}
                              onChange={(e) => handleVariantFieldChange(v.id, "color", e.target.value)}
                              className="input px-2 py-1 text-xs"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold uppercase tracking-wider text-muted">SKU</label>
                            <input
                              type="text"
                              value={v.sku}
                              onChange={(e) => handleVariantFieldChange(v.id, "sku", e.target.value)}
                              className="input px-2 py-1 text-xs"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold uppercase tracking-wider text-muted">Price ($)</label>
                            <input
                              type="text"
                              value={v.price}
                              onChange={(e) => handleVariantFieldChange(v.id, "price", e.target.value)}
                              className="input px-2 py-1 text-xs"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold uppercase tracking-wider text-muted">Stock</label>
                            <input
                              type="number"
                              value={v.stock_quantity}
                              onChange={(e) => handleVariantFieldChange(v.id, "stock_quantity", Number(e.target.value))}
                              className="input px-2 py-1 text-xs"
                            />
                          </div>
                        </div>

                        {/* Image picker & Save / Delete row */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-2 border-t border-line/30 gap-3">
                          
                          {/* Image preview & change button */}
                          <div className="flex gap-2 items-center">
                            {v.image_url ? (
                              <div className="relative w-10 h-10 border border-line bg-stone/20 rounded overflow-hidden">
                                <img src={v.image_url} alt="Variant Preview" className="w-full h-full object-cover" />
                                <button
                                  type="button"
                                  onClick={() => handleVariantFieldChange(v.id, "image_url", null)}
                                  className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-[8px] uppercase font-bold"
                                >
                                  Clear
                                </button>
                              </div>
                            ) : (
                              <div className="w-10 h-10 border border-dashed border-line bg-cream flex items-center justify-center rounded text-[9px] text-muted leading-none text-center">
                                No Image
                              </div>
                            )}
                            <button
                              type="button"
                              onClick={() => setPickerTarget(v.id)}
                              className="btn-outline text-[10px] px-2 py-1 h-auto"
                            >
                              {v.image_url ? "Change Image" : "Add Image"}
                            </button>
                          </div>

                          {/* Save & Delete actions */}
                          <div className="flex gap-2 w-full sm:w-auto justify-end">
                            <button
                              type="button"
                              onClick={() => handleDeleteVariant(v.id)}
                              className="text-red-600 hover:bg-red-50 p-2 rounded transition-colors text-xs flex items-center gap-1"
                              title="Delete variant"
                            >
                              <Trash2 size={14} /> <span className="sm:hidden">Delete</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSaveVariant(v)}
                              disabled={v.saving}
                              className={`btn-primary text-[10px] px-3 py-1.5 h-auto flex items-center gap-1 ${
                                v.success ? "bg-green-700 hover:bg-green-800" : ""
                              }`}
                            >
                              {v.saving ? (
                                <>
                                  <Loader2 className="animate-spin h-3.5 w-3.5" />
                                  Saving...
                                </>
                              ) : v.success ? (
                                <>
                                  Saved <Check size={10} className="stroke-[3px]" />
                                </>
                              ) : (
                                <>
                                  Save Variant <Save size={10} />
                                </>
                              )}
                            </button>
                          </div>
                        </div>

                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-line bg-cream/40 flex justify-end">
          <button 
            onClick={onClose} 
            className="btn-outline text-xs px-6 py-2.5 h-auto font-medium"
          >
            Close Editor
          </button>
        </div>

      </div>

      {/* Embedded Media Picker */}
      <MediaPickerModal
        isOpen={pickerTarget !== null}
        onClose={() => setPickerTarget(null)}
        onSelect={(url) => {
          if (pickerTarget === "new") {
            setNewImageUrl(url);
          } else if (typeof pickerTarget === "number") {
            handleVariantFieldChange(pickerTarget, "image_url", url);
          }
        }}
      />
    </div>
  );
}
