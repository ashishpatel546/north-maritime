"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Plus, Pencil, Trash2, Save, X, Upload, Loader2, User } from "lucide-react";
import Image from "next/image";
import ImageCropModal from "@/components/admin/ImageCropModal";

interface Promoter {
  id: string;
  name: string;
  designation: string;
  bio: string;
  imageKey?: string;
  imageUrl?: string; // presigned URL returned by API
}

const emptyForm = { name: "", designation: "", bio: "", imageKey: "" };

export default function PromotersAdmin() {
  const [promoters, setPromoters] = useState<Promoter[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [cropFile, setCropFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const fetch_ = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/promoters");
    if (res.ok) setPromoters(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => { fetch_(); }, [fetch_]);

  const pickFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCropFile(file);
    e.target.value = "";
  };

  const handleCropped = (cropped: File) => {
    setImageFile(cropped);
    setImagePreview(URL.createObjectURL(cropped));
    setCropFile(null);
  };

  const handleSave = async () => {
    if (!form.name || !form.designation || !form.bio) {
      setError("Name, Designation, and Description are required.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      let imageKey = form.imageKey;

      // Upload new image if selected
      if (imageFile) {
        setUploading(true);
        const urlRes = await fetch("/api/admin/upload-url", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ filename: imageFile.name, contentType: imageFile.type, folder: "images/promoters" }),
        });
        const { uploadUrl, key } = await urlRes.json();
        await fetch(uploadUrl, { method: "PUT", body: imageFile, headers: { "Content-Type": imageFile.type } });
        imageKey = key;
        setUploading(false);
      }

      const payload = { ...form, imageKey };

      if (editingId) {
        await fetch("/api/admin/promoters", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...payload, id: editingId }),
        });
      } else {
        await fetch("/api/admin/promoters", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      await fetch_();
      handleCancel();
    } finally {
      setSaving(false);
      setUploading(false);
    }
  };

  const handleEdit = (p: Promoter) => {
    setEditingId(p.id);
    setForm({ name: p.name, designation: p.designation, bio: p.bio, imageKey: p.imageKey ?? "" });
    setImagePreview(p.imageUrl ?? null);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this promoter?")) return;
    await fetch(`/api/admin/promoters?id=${id}`, { method: "DELETE" });
    fetch_();
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    setImageFile(null);
    setImagePreview(null);
    setCropFile(null);
    setError("");
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-brand-950">Promoters</h1>
          <p className="text-gray-500 mt-1">Manage the team profiles shown on the About page.</p>
        </div>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-brand-950 hover:bg-brand-800 text-white px-5 py-2.5 rounded-xl font-bold transition-colors shadow-md"
          >
            <Plus size={18} /> Add Promoter
          </button>
        )}
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 mb-8">
          <h2 className="text-lg font-black text-brand-950 mb-5">
            {editingId ? "Edit Promoter" : "New Promoter"}
          </h2>
          {error && <p className="text-red-500 text-sm mb-4 bg-red-50 p-3 rounded-lg">{error}</p>}

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Name *</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Capt. Rajeev Sharma"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-brand-500 outline-none text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Designation *</label>
                <input value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })}
                  placeholder="Founder & Master Mariner"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-brand-500 outline-none text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Description / Bio *</label>
                <textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  rows={4} placeholder="Brief bio..."
                  className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-brand-500 outline-none text-sm resize-none" />
              </div>
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wide">Photo</label>
              <div
                onClick={() => fileRef.current?.click()}
                className="border-2 border-dashed border-gray-300 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-brand-500 transition-colors overflow-hidden"
                style={{ minHeight: 200 }}
              >
                {imagePreview ? (
                  <div className="relative w-full" style={{ height: 200 }}>
                    <Image src={imagePreview} alt="Preview" fill className="object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <p className="text-white text-sm font-bold">Click to change</p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center p-8">
                    <Upload size={36} className="text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500 text-sm font-medium">Click to upload photo</p>
                    <p className="text-gray-400 text-xs mt-1">JPG, PNG — max 5MB</p>
                  </div>
                )}
              </div>
              <input ref={fileRef} type="file" accept="image/*" onChange={pickFile} className="hidden" />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button onClick={handleSave} disabled={saving || uploading}
              className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-brand-950 px-6 py-2.5 rounded-xl font-black transition-colors disabled:opacity-60">
              {saving || uploading ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
              {uploading ? "Uploading..." : saving ? "Saving..." : "Save Promoter"}
            </button>
            <button onClick={handleCancel} className="flex items-center gap-2 border border-gray-300 text-gray-600 px-6 py-2.5 rounded-xl font-bold transition-colors hover:bg-gray-50">
              <X size={16} /> Cancel
            </button>
          </div>
        </div>
      )}

      {cropFile && (
        <ImageCropModal
          file={cropFile}
          aspect={1}
          onCancel={() => setCropFile(null)}
          onCropped={handleCropped}
        />
      )}

      {/* Cards */}
      {loading ? (
        <div className="flex justify-center py-20"><Loader2 size={32} className="animate-spin text-brand-500" /></div>
      ) : promoters.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
          <p className="text-gray-400 font-medium">No promoters yet. Click "Add Promoter" to get started.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {promoters.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="h-48 bg-gray-100 relative flex items-center justify-center">
                {p.imageUrl ? (
                  <Image src={p.imageUrl} alt={p.name} fill className="object-cover" />
                ) : (
                  <User size={56} className="text-gray-300" />
                )}
              </div>
              <div className="p-5">
                <h3 className="font-black text-brand-950 text-lg">{p.name}</h3>
                <p className="text-yellow-600 text-sm font-bold mb-2">{p.designation}</p>
                <p className="text-gray-500 text-xs line-clamp-2">{p.bio}</p>
                <div className="flex gap-2 mt-4">
                  <button onClick={() => handleEdit(p)} className="flex-1 flex items-center justify-center gap-1 text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 py-2 rounded-lg transition-colors">
                    <Pencil size={13} /> Edit
                  </button>
                  <button onClick={() => handleDelete(p.id)} className="flex-1 flex items-center justify-center gap-1 text-xs font-bold text-red-500 bg-red-50 hover:bg-red-100 py-2 rounded-lg transition-colors">
                    <Trash2 size={13} /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
