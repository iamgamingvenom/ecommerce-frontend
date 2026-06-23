"use client";

import { useEffect, useState } from "react";
import { api, ApiError } from "@/lib/api";
import { Loader2, Save } from "lucide-react";

type CMSTab = "about" | "contact" | "policies";

export default function ManagePagesCMS() {
  const [activeTab, setActiveTab] = useState<CMSTab>("about");
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fields state
  const [aboutText, setAboutText] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactAddress, setContactAddress] = useState("");
  const [contactHours, setContactHours] = useState("");
  const [privacyText, setPrivacyText] = useState("");
  const [termsText, setTermsText] = useState("");
  const [returnsText, setReturnsText] = useState("");

  useEffect(() => {
    api.getSettings()
      .then((data) => {
        setSettings(data);
        setAboutText(data.about_text || "");
        setContactEmail(data.contact_email || "");
        setContactPhone(data.contact_phone || "");
        setContactAddress(data.contact_address || "");
        setContactHours(data.contact_hours || "");
        setPrivacyText(data.privacy_text || "");
        setTermsText(data.terms_text || "");
        setReturnsText(data.returns_text || "");
      })
      .catch((err) => {
        setError(err instanceof ApiError ? err.message : "Failed to load page settings");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    const payload = {
      about_text: aboutText,
      contact_email: contactEmail,
      contact_phone: contactPhone,
      contact_address: contactAddress,
      contact_hours: contactHours,
      privacy_text: privacyText,
      terms_text: termsText,
      returns_text: returnsText,
    };

    try {
      const updated = await api.updateSettings(payload);
      setSettings(updated);
      setSuccess("Page settings saved successfully!");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="animate-spin text-muted h-6 w-6 mr-2" />
        <span className="text-sm text-muted">Loading settings...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-2xl mb-2">PAGES CMS</h2>
        <p className="text-sm text-muted">Customize the information, headers, and policies displayed across static pages.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-line mb-6 overflow-x-auto whitespace-nowrap scrollbar-hide">
        <button
          onClick={() => setActiveTab("about")}
          className={`pb-3 text-xs tracking-wide2 font-bold uppercase transition-colors ${
            activeTab === "about"
              ? "text-ink border-b-2 border-ink"
              : "text-muted hover:text-ink"
          }`}
        >
          About Us Page
        </button>
        <button
          onClick={() => setActiveTab("contact")}
          className={`pb-3 text-xs tracking-wide2 font-bold uppercase transition-colors ${
            activeTab === "contact"
              ? "text-ink border-b-2 border-ink"
              : "text-muted hover:text-ink"
          }`}
        >
          Contact Info
        </button>
        <button
          onClick={() => setActiveTab("policies")}
          className={`pb-3 text-xs tracking-wide2 font-bold uppercase transition-colors ${
            activeTab === "policies"
              ? "text-ink border-b-2 border-ink"
              : "text-muted hover:text-ink"
          }`}
        >
          Policies (Privacy, Terms, Returns)
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {success && (
          <p className="text-xs font-semibold text-green-800 bg-green-50 border border-green-200 p-3 rounded">
            {success}
          </p>
        )}
        {error && (
          <p className="text-xs font-semibold text-red-800 bg-red-50 border border-red-200 p-3 rounded">
            {error}
          </p>
        )}

        {/* About tab */}
        {activeTab === "about" && (
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted block">
                About Us Text content
              </label>
              <textarea
                value={aboutText}
                onChange={(e) => setAboutText(e.target.value)}
                placeholder="Enter introduction text, store history, or mission statements..."
                rows={10}
                className="input resize-y"
              />
              <span className="text-[10px] text-muted block mt-1">
                Leave empty to fallback to default beautiful hardcoded presentation.
              </span>
            </div>
          </div>
        )}

        {/* Contact Tab */}
        {activeTab === "contact" && (
          <div className="space-y-4 bg-paper p-6 border border-line rounded">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted block">
                  Support Email
                </label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="e.g. info@coolclick.com"
                  className="input"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted block">
                  Store Phone Number
                </label>
                <input
                  type="text"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="e.g. +233 (0) 55 123 4567"
                  className="input"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted block">
                Physical Store Address
              </label>
              <textarea
                value={contactAddress}
                onChange={(e) => setContactAddress(e.target.value)}
                placeholder="e.g. Accra Mall, Spintex Road, Accra, Ghana"
                rows={3}
                className="input resize-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted block">
                Store Hours
              </label>
              <textarea
                value={contactHours}
                onChange={(e) => setContactHours(e.target.value)}
                placeholder="e.g. Mon - Sat: 9 AM - 8 PM, Sun: 11 AM - 6 PM"
                rows={2}
                className="input resize-none"
              />
            </div>
          </div>
        )}

        {/* Policies Tab */}
        {activeTab === "policies" && (
          <div className="space-y-6">
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted block">
                Privacy Policy Document
              </label>
              <textarea
                value={privacyText}
                onChange={(e) => setPrivacyText(e.target.value)}
                placeholder="Full Privacy Policy details..."
                rows={8}
                className="input resize-y"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted block">
                Terms & Conditions Document
              </label>
              <textarea
                value={termsText}
                onChange={(e) => setTermsText(e.target.value)}
                placeholder="Full Terms & Conditions details..."
                rows={8}
                className="input resize-y"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted block">
                Return & Refund Policy Document
              </label>
              <textarea
                value={returnsText}
                onChange={(e) => setReturnsText(e.target.value)}
                placeholder="Full Return & Refund Policy details..."
                rows={8}
                className="input resize-y"
              />
            </div>
          </div>
        )}

        {/* Action Button */}
        <button
          type="submit"
          disabled={saving}
          className="btn-primary flex items-center gap-2 px-8 uppercase text-xs tracking-wider"
        >
          {saving ? (
            <>
              <Loader2 className="animate-spin h-4 w-4" />
              Saving Settings...
            </>
          ) : (
            <>
              Save Changes <Save size={12} />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
