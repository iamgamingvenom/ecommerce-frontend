"use client";

import { useEffect, useState, useRef } from "react";
import { X, Search, Upload, Trash2, Loader2, Check } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import type { MediaAsset } from "@/types";

interface MediaPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
}

export default function MediaPickerModal({
  isOpen,
  onClose,
  onSelect,
}: MediaPickerModalProps) {
  const [activeTab, setActiveTab] = useState<"library" | "upload">("library");
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  // Selection state
  const [selectedAsset, setSelectedAsset] = useState<MediaAsset | null>(null);
  
  // Upload states
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load library assets
  const loadAssets = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await api.listMediaAssets();
      setAssets(data);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to load media assets");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadAssets();
      setSelectedAsset(null);
      setActiveTab("library");
      setUploadFile(null);
      setError("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Filter assets by search query
  const filteredAssets = assets.filter((asset) =>
    asset.filename.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle asset deletion
  const handleDeleteAsset = async (e: React.MouseEvent, assetId: number) => {
    e.stopPropagation();
    if (!confirm("Are you sure you want to delete this image? It will be permanently removed from S3.")) {
      return;
    }
    try {
      await api.deleteMediaAsset(assetId);
      setAssets((prev) => prev.filter((a) => a.id !== assetId));
      if (selectedAsset?.id === assetId) {
        setSelectedAsset(null);
      }
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to delete asset");
    }
  };

  // Handle uploading files
  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadFile) return;

    setUploading(true);
    setError("");
    try {
      const newAsset = await api.uploadImage(uploadFile);
      onSelect(newAsset.s3_url);
      onClose();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to upload file");
    } finally {
      setUploading(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith("image/")) {
        setUploadFile(file);
      } else {
        setError("Only image files are allowed.");
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      {/* Modal Card */}
      <div className="bg-paper border border-line w-full max-w-4xl h-[80vh] flex flex-col shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-6 border-b border-line flex items-center justify-between">
          <h2 className="font-display text-2xl tracking-wide2">MEDIA LIBRARY</h2>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-stone rounded transition-colors text-muted hover:text-ink"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 border-b border-line flex gap-6 bg-cream/50">
          <button
            onClick={() => setActiveTab("library")}
            className={`py-3 text-xs tracking-wide2 font-semibold border-b-2 transition-colors uppercase ${
              activeTab === "library"
                ? "border-ink text-ink font-bold"
                : "border-transparent text-muted hover:text-ink"
            }`}
          >
            Choose Existing ({assets.length})
          </button>
          <button
            onClick={() => setActiveTab("upload")}
            className={`py-3 text-xs tracking-wide2 font-semibold border-b-2 transition-colors uppercase ${
              activeTab === "upload"
                ? "border-ink text-ink font-bold"
                : "border-transparent text-muted hover:text-ink"
            }`}
          >
            Upload New
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 min-h-0">
          {error && (
            <div className="mb-4 text-xs font-medium text-red-700 bg-red-50 border border-red-200 p-3 rounded">
              {error}
            </div>
          )}

          {activeTab === "library" ? (
            <div className="flex flex-col h-full space-y-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-2.5 text-muted h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search by filename..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input pl-9"
                />
              </div>

              {/* Grid / List of media */}
              {loading ? (
                <div className="flex-1 flex flex-col items-center justify-center">
                  <Loader2 className="animate-spin text-muted mb-2" size={32} />
                  <span className="text-xs text-muted">Loading your media...</span>
                </div>
              ) : filteredAssets.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center border border-dashed border-line rounded bg-stone/20 p-8 text-center">
                  <span className="text-sm font-medium text-muted">
                    {searchQuery ? "No matching assets found" : "No images uploaded yet."}
                  </span>
                  <button
                    onClick={() => setActiveTab("upload")}
                    className="mt-2 text-xs font-bold text-ink underline"
                  >
                    Upload your first image
                  </button>
                </div>
              ) : (
                <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-4 overflow-y-auto pr-1 pb-4">
                  {filteredAssets.map((asset) => {
                    const isSelected = selectedAsset?.id === asset.id;
                    return (
                      <div
                        key={asset.id}
                        onClick={() => setSelectedAsset(asset)}
                        onDoubleClick={() => {
                          onSelect(asset.s3_url);
                          onClose();
                        }}
                        className={`group relative aspect-square border cursor-pointer overflow-hidden rounded bg-stone/30 flex items-center justify-center transition-all ${
                          isSelected
                            ? "border-ink ring-2 ring-ink ring-offset-2"
                            : "border-line hover:border-muted"
                        }`}
                      >
                        {/* Thumbnail Image */}
                        <img
                          src={asset.s3_url}
                          alt={asset.filename}
                          className="w-full h-full object-cover select-none transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />

                        {/* Hover Overlay with Name */}
                        <div className="absolute inset-x-0 bottom-0 bg-black/70 p-2 text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity truncate">
                          {asset.filename}
                        </div>

                        {/* Selected Indicator Checkmark */}
                        {isSelected && (
                          <div className="absolute top-2 right-2 bg-ink text-paper rounded-full p-1 shadow-md">
                            <Check size={12} className="stroke-[3px]" />
                          </div>
                        )}

                        {/* Delete Button */}
                        <button
                          onClick={(e) => handleDeleteAsset(e, asset.id)}
                          className="absolute top-2 left-2 bg-red-600 hover:bg-red-700 text-white rounded p-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:scale-105"
                          title="Delete image"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            // Upload Tab
            <div className="h-full flex flex-col items-center justify-center">
              <form onSubmit={handleUploadSubmit} className="w-full max-w-md space-y-6">
                <div
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-line hover:border-ink rounded-lg p-12 text-center cursor-pointer transition-colors bg-stone/10 hover:bg-stone/20 flex flex-col items-center justify-center min-h-[220px]"
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                  
                  <div className="w-12 h-12 bg-cream border border-line rounded-full flex items-center justify-center mb-4">
                    <Upload className="text-muted h-6 w-6" />
                  </div>

                  {uploadFile ? (
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-ink truncate max-w-[280px]">
                        {uploadFile.name}
                      </p>
                      <p className="text-xs text-muted">
                        {(uploadFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-sm font-medium">Drag & drop your image here</p>
                      <p className="text-xs text-muted mt-1">or click to browse from your PC</p>
                    </div>
                  )}
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setUploadFile(null);
                      setActiveTab("library");
                    }}
                    className="btn-outline flex-1"
                    disabled={uploading}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary flex-1 flex items-center justify-center gap-2"
                    disabled={!uploadFile || uploading}
                  >
                    {uploading ? (
                      <>
                        <Loader2 className="animate-spin h-4 w-4" />
                        Uploading...
                      </>
                    ) : (
                      "Upload and Select"
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Footer actions for Library */}
        {activeTab === "library" && (
          <div className="p-6 border-t border-line flex items-center justify-between bg-cream/30">
            <div className="text-xs text-muted max-w-[50%] truncate">
              {selectedAsset ? `Selected: ${selectedAsset.filename}` : "No image selected"}
            </div>
            <div className="flex gap-3">
              <button onClick={onClose} className="btn-outline">
                Cancel
              </button>
              <button
                disabled={!selectedAsset}
                onClick={() => {
                  if (selectedAsset) {
                    onSelect(selectedAsset.s3_url);
                    onClose();
                  }
                }}
                className="btn-primary disabled:opacity-50 disabled:pointer-events-none"
              >
                Select Image
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
