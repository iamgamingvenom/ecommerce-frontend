"use client";

import { useEffect, useState } from "react";
import { X, Loader2, Save } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import type { Category } from "@/types";

interface EditCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: Category | null;
  onSave: () => void;
}

export default function EditCategoryModal({
  isOpen,
  onClose,
  category,
  onSave,
}: EditCategoryModalProps) {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen && category) {
      setName(category.name);
      setSlug(category.slug);
      setIsActive(category.is_active);
      setError("");
    }
  }, [isOpen, category]);

  if (!isOpen || !category) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await api.updateCategory(category.id, { name, slug, is_active: isActive });
      onSave();
      onClose();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to update category");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-paper border border-line w-full max-w-md shadow-2xl flex flex-col p-6 space-y-6 relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl uppercase tracking-wide">Edit Category</h2>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-stone rounded transition-colors text-muted hover:text-ink"
          >
            <X size={18} />
          </button>
        </div>

        {error && (
          <div className="text-xs font-semibold text-red-800 bg-red-50 border border-red-200 p-3 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted">Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input"
              placeholder="e.g. T-Shirts"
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
              placeholder="e.g. t-shirts"
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer pt-2">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="w-4 h-4 text-ink bg-paper border-line rounded focus:ring-ink focus:ring-offset-paper"
            />
            <span className="text-sm font-medium text-ink">Active (visible on site)</span>
          </label>

          <div className="flex gap-3 justify-end pt-2">
            <button
              type="button"
              onClick={onClose}
              className="btn-outline text-xs px-4 py-2 h-auto"
              disabled={saving}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary text-xs px-4 py-2 h-auto flex items-center gap-1.5"
              disabled={saving}
            >
              {saving ? (
                <>
                  <Loader2 className="animate-spin h-3.5 w-3.5" />
                  Saving...
                </>
              ) : (
                <>
                  Save Changes <Save size={12} />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
