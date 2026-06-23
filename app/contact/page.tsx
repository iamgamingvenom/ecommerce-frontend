"use client";

import { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Clock, Send, Loader2 } from "lucide-react";
import { api } from "@/lib/api";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const [settings, setSettings] = useState<Record<string, string>>({});

  useEffect(() => {
    api.getSettings()
      .then(setSettings)
      .catch(() => {});
  }, []);

  const contactEmail = settings.contact_email || "info@coolclick.com";
  const contactPhone = settings.contact_phone || "+233 (0) 55 123 4567";
  const contactAddress = settings.contact_address || "Accra Mall, Spintex Road,\nAccra, Ghana";
  const contactHours = settings.contact_hours || "Mon – Sat: 9:00 AM – 8:00 PM\nSun: 11:00 AM – 6:00 PM";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError("");
    setSuccess("");
    
    // Simulate API call
    setTimeout(() => {
      setSending(false);
      setSuccess("Your message has been sent successfully. We will get back to you soon!");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    }, 1500);
  };

  return (
    <div className="py-12 md:py-20 max-w-4xl mx-auto space-y-12">
      <header className="space-y-3">
        <h1 className="font-display text-4xl sm:text-5xl leading-tight">CONTACT US</h1>
        <p className="text-sm uppercase tracking-widest text-muted">Get in touch with our team</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="md:col-span-7 space-y-4">
          {success && (
            <div className="text-xs font-medium text-green-800 bg-green-50 border border-green-200 p-4 rounded">
              {success}
            </div>
          )}
          {error && (
            <div className="text-xs font-medium text-red-800 bg-red-50 border border-red-200 p-4 rounded">
              {error}
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted">Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="input"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="input"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted">Subject</label>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="What is this regarding?"
              className="input"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted">Message</label>
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here..."
              className="input resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            className="btn-primary w-full flex items-center justify-center gap-2 uppercase text-xs tracking-wider"
          >
            {sending ? (
              <>
                <Loader2 className="animate-spin h-4 w-4" />
                Sending Message...
              </>
            ) : (
              <>
                Send Message <Send size={12} />
              </>
            )}
          </button>
        </form>

        {/* Contact Info Sidebar */}
        <div className="md:col-span-5 bg-paper border border-line rounded p-8 space-y-8">
          <div className="space-y-2">
            <h2 className="font-display text-xl uppercase tracking-wide">Accra Store</h2>
            <p className="text-xs text-muted leading-relaxed uppercase">
              Visit our flagship boutique location in the heart of Accra.
            </p>
          </div>

          <div className="space-y-4 text-sm">
            <div className="flex gap-4 items-start">
              <MapPin className="text-muted h-5 w-5 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Location</p>
                <div className="text-muted text-xs mt-0.5 leading-relaxed whitespace-pre-line">
                  {contactAddress}
                </div>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <Clock className="text-muted h-5 w-5 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Hours</p>
                <div className="text-muted text-xs mt-0.5 leading-relaxed whitespace-pre-line">
                  {contactHours}
                </div>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <Phone className="text-muted h-5 w-5 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Phone</p>
                <a href={`tel:${contactPhone}`} className="text-muted text-xs hover:text-ink transition-colors block mt-0.5">
                  {contactPhone}
                </a>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <Mail className="text-muted h-5 w-5 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Email</p>
                <a href={`mailto:${contactEmail}`} className="text-muted text-xs hover:text-ink transition-colors block mt-0.5">
                  {contactEmail}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
