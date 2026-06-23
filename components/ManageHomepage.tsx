"use client";

import { useState, useEffect } from "react";
import { api, ApiError } from "@/lib/api";
import MediaPickerModal from "./MediaPickerModal";

const IMAGE_SLOTS = [
  { key: "hero_image_1", label: "Hero Image 1" },
  { key: "hero_image_2", label: "Hero Image 2" },
  { key: "collage_image_1", label: "Collage Image 1 (Tall Left)" },
  { key: "collage_image_2", label: "Collage Image 2 (Medium Center)" },
  { key: "collage_image_3", label: "Collage Image 3 (Stacked Top Right)" },
  { key: "collage_image_4", label: "Collage Image 4 (Stacked Bottom Right)" },
];

export default function ManageHomepage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [uploadingSlot, setUploadingSlot] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.getSettings()
      .then((data) => setSettings(data))
      .catch((err) => setError(err instanceof ApiError ? err.message : "Failed to load settings"))
      .finally(() => setLoading(false));
  }, []);

  async function handleSelectImage(key: string, url: string) {
    setUploadingSlot(key);
    setError("");
    try {
      const newSettings = await api.updateSettings({ [key]: url });
      setSettings(newSettings);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to update homepage image");
    } finally {
      setUploadingSlot(null);
    }
  }

  if (loading) return <p className="text-sm text-muted py-4">Loading settings...</p>;

  return (
    <div className="space-y-12">
      {error && <p className="text-sm text-red-700 bg-red-50 p-3 rounded">{error}</p>}
      
      <section>
        <h2 className="font-display text-2xl mb-2">HOMEPAGE CMS</h2>
        <p className="text-sm text-muted mb-8">Upload or select images for the homepage hero sections and collages.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {IMAGE_SLOTS.map((slot) => {
            const currentUrl = settings[slot.key];
            const isUploading = uploadingSlot === slot.key;

            return (
              <div key={slot.key} className="border border-line rounded p-4 flex flex-col gap-4 bg-paper">
                <h3 className="text-sm font-medium">{slot.label}</h3>
                
                <div className="bg-stone border border-dashed border-line rounded h-40 flex items-center justify-center overflow-hidden relative">
                  {currentUrl ? (
                    <img src={currentUrl} alt={slot.label} className="object-cover w-full h-full" />
                  ) : (
                    <span className="text-xs text-muted font-medium uppercase tracking-widest px-4 py-2 rounded-full border border-muted/30">
                      No Image
                    </span>
                  )}
                  {isUploading && (
                    <div className="absolute inset-0 bg-paper/80 flex items-center justify-center text-xs font-medium uppercase tracking-widest text-ink">
                      Updating...
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setSelectedSlot(slot.key)}
                  className="btn-outline w-full"
                  disabled={isUploading}
                >
                  {currentUrl ? "Change Image" : "Select Image"}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <MediaPickerModal
        isOpen={selectedSlot !== null}
        onClose={() => setSelectedSlot(null)}
        onSelect={(url) => {
          if (selectedSlot) {
            handleSelectImage(selectedSlot, url);
          }
        }}
      />
    </div>
  );
}
