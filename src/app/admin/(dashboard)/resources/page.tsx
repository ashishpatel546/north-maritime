"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, Pencil, Trash2, Save, X, ExternalLink, Loader2 } from "lucide-react";

type ResourceType = "EXAM" | "INFORMATION" | "OTHERS";

interface Resource {
  id: string;
  title: string;
  link: string;
  description: string;
  type: ResourceType;
  lastDate?: string;
}

const empty: Omit<Resource, "id"> = {
  title: "",
  link: "",
  description: "",
  type: "INFORMATION",
  lastDate: "",
};

const typeColors: Record<ResourceType, string> = {
  EXAM: "bg-red-100 text-red-700",
  INFORMATION: "bg-blue-100 text-blue-700",
  OTHERS: "bg-gray-100 text-gray-700",
};

export default function ResourcesAdmin() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState<Omit<Resource, "id">>(empty);
  const [error, setError] = useState("");

  const fetchResources = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/resources");
    if (res.ok) setResources(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => { fetchResources(); }, [fetchResources]);

  const handleSave = async () => {
    if (!form.title || !form.link || !form.description) {
      setError("Title, Link and Description are required.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      if (editingId) {
        await fetch("/api/admin/resources", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...form, id: editingId }),
        });
      } else {
        await fetch("/api/admin/resources", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      }
      await fetchResources();
      setShowAddForm(false);
      setEditingId(null);
      setForm(empty);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (r: Resource) => {
    setEditingId(r.id);
    setForm({ title: r.title, link: r.link, description: r.description, type: r.type, lastDate: r.lastDate ?? "" });
    setShowAddForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this resource? This cannot be undone.")) return;
    await fetch(`/api/admin/resources?id=${id}`, { method: "DELETE" });
    fetchResources();
  };

  const handleCancel = () => {
    setShowAddForm(false);
    setEditingId(null);
    setForm(empty);
    setError("");
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-brand-950">Resources</h1>
          <p className="text-gray-500 mt-1">Manage preparation resources shown to candidates.</p>
        </div>
        {!showAddForm && (
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-2 bg-brand-950 hover:bg-brand-800 text-white px-5 py-2.5 rounded-xl font-bold transition-colors shadow-md"
          >
            <Plus size={18} /> Add Resource
          </button>
        )}
      </div>

      {/* Add / Edit Form */}
      {showAddForm && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 mb-8">
          <h2 className="text-lg font-black text-brand-950 mb-5">
            {editingId ? "Edit Resource" : "New Resource"}
          </h2>

          {error && <p className="text-red-500 text-sm mb-4 bg-red-50 p-3 rounded-lg">{error}</p>}

          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Title *</label>
              <input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. IMU CET Mock Test 2027"
                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-brand-500 outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Link URL *</label>
              <input
                value={form.link}
                onChange={(e) => setForm({ ...form, link: e.target.value })}
                placeholder="https://..."
                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-brand-500 outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Type *</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value as ResourceType })}
                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-brand-500 outline-none text-sm"
              >
                <option value="EXAM">EXAM</option>
                <option value="INFORMATION">INFORMATION</option>
                <option value="OTHERS">OTHERS</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Last Date (optional)</label>
              <input
                type="date"
                value={form.lastDate}
                onChange={(e) => setForm({ ...form, lastDate: e.target.value })}
                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-brand-500 outline-none text-sm"
              />
            </div>
          </div>
          <div className="mb-5">
            <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Description *</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
              placeholder="Brief description of this resource..."
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-brand-500 outline-none text-sm resize-none"
            />
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-brand-950 px-6 py-2.5 rounded-xl font-black transition-colors disabled:opacity-60"
            >
              {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
              {saving ? "Saving..." : "Save Resource"}
            </button>
            <button onClick={handleCancel} className="flex items-center gap-2 border border-gray-300 text-gray-600 px-6 py-2.5 rounded-xl font-bold transition-colors hover:bg-gray-50">
              <X size={16} /> Cancel
            </button>
          </div>
        </div>
      )}

      {/* Resources Table */}
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 size={32} className="animate-spin text-brand-500" />
        </div>
      ) : resources.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
          <p className="text-gray-400 font-medium">No resources yet. Click "Add Resource" to get started.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead style={{ background: "#0f1f4a" }}>
              <tr>
                {["Title", "Type", "Last Date", "Actions"].map((h) => (
                  <th key={h} className="px-5 py-4 text-left text-xs font-black text-gray-300 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {resources.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="font-semibold text-brand-950">{r.title}</div>
                    <div className="text-gray-400 text-xs mt-0.5 line-clamp-1">{r.description}</div>
                    <a href={r.link} target="_blank" rel="noopener noreferrer" className="text-blue-500 text-xs flex items-center gap-1 mt-1 hover:underline">
                      <ExternalLink size={10} /> {r.link.slice(0, 40)}...
                    </a>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${typeColors[r.type]}`}>{r.type}</span>
                  </td>
                  <td className="px-5 py-4 text-gray-500">{r.lastDate ? new Date(r.lastDate).toLocaleDateString() : "—"}</td>
                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(r)} className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors">
                        <Pencil size={16} />
                      </button>
                      <button onClick={() => handleDelete(r.id)} className="p-2 rounded-lg text-red-500 hover:bg-red-50 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
