"use client";

import { useState, useEffect } from "react";
import { Save, Loader2, Check } from "lucide-react";

interface ContactSettings {
  phone: string;
  whatsappPhone: string;
  email: string;
  address: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
}

const defaults: ContactSettings = {
  phone: "9711741487",
  whatsappPhone: "919711741487",
  email: "info@northmaritime.in",
  address: "123 Maritime Avenue, New Delhi, India 110001",
  facebookUrl: "",
  instagramUrl: "",
  youtubeUrl: "",
};

export default function ContactSettingsAdmin() {
  const [form, setForm] = useState<ContactSettings>(defaults);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/admin/contact-settings")
      .then((r) => r.ok ? r.json() : defaults)
      .then((d) => { setForm({ ...defaults, ...d }); setLoading(false); });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);
    await fetch("/api/admin/contact-settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 size={32} className="animate-spin text-brand-500" /></div>;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-black text-brand-950">Contact Settings</h1>
        <p className="text-gray-500 mt-1">Update the contact details shown on the Contact page and footer.</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 max-w-2xl">
        <div className="space-y-5">
          {[
            { label: "Phone Number", key: "phone" as const, placeholder: "9711741487", help: "Shown on contact page and footer. Include country code if needed." },
            { label: "WhatsApp Number", key: "whatsappPhone" as const, placeholder: "919711741487", help: "Must include country code (e.g. 91 for India). Used in WhatsApp links and QR code." },
            { label: "Email Address", key: "email" as const, placeholder: "info@northmaritime.in", help: "Shown in footer and contact page." },
            { label: "Facebook URL", key: "facebookUrl" as const, placeholder: "https://www.facebook.com/northmaritime", help: "Full URL to your Facebook page. Leave blank to hide the icon in the footer." },
            { label: "Instagram URL", key: "instagramUrl" as const, placeholder: "https://www.instagram.com/northmaritime", help: "Full URL to your Instagram profile. Leave blank to hide the icon in the footer." },
            { label: "YouTube URL", key: "youtubeUrl" as const, placeholder: "https://www.youtube.com/@northmaritime", help: "Full URL to your YouTube channel. Leave blank to hide the icon in the footer." },
          ].map(({ label, key, placeholder, help }) => (
            <div key={key}>
              <label className="block text-xs font-black text-gray-600 mb-1 uppercase tracking-wide">{label}</label>
              <input
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                placeholder={placeholder}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-500 outline-none text-sm"
              />
              <p className="text-gray-400 text-xs mt-1">{help}</p>
            </div>
          ))}

          <div>
            <label className="block text-xs font-black text-gray-600 mb-1 uppercase tracking-wide">Address</label>
            <textarea
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              rows={3}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-500 outline-none text-sm resize-none"
            />
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-black transition-colors disabled:opacity-60 ${saved ? "bg-green-500 text-white" : "bg-yellow-400 hover:bg-yellow-300 text-brand-950"}`}
          >
            {saving ? <Loader2 size={16} className="animate-spin" /> : saved ? <Check size={16} /> : <Save size={16} />}
            {saving ? "Saving..." : saved ? "Saved!" : "Save Settings"}
          </button>
        </div>
      </div>
    </div>
  );
}
