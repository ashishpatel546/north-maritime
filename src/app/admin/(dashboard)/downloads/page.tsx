"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Save,
  X,
  Loader2,
  Upload,
  FileDown,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  type DownloadFile,
  DOWNLOAD_TITLE_MAX_LEN as TITLE_MAX,
  DOWNLOAD_DESCRIPTION_MAX_LEN as DESCRIPTION_MAX,
  DOWNLOAD_MAX_FILE_SIZE as MAX_FILE_SIZE,
  formatBytes,
} from "@/lib/downloads";

const emptyForm = { title: "", description: "", fileKey: "", fileName: "", fileSize: 0, mimeType: "" };

export default function DownloadsAdmin() {
  const [items, setItems] = useState<DownloadFile[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const fetchList = useCallback(async (p: number, q: string) => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(p) });
    if (q) params.set("q", q);
    const res = await fetch(`/api/admin/downloads?${params}`);
    if (res.ok) {
      const data = await res.json();
      setItems(data.items);
      setTotal(data.total);
      setTotalPages(data.totalPages);
      setPage(data.page);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => fetchList(1, search), 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const pickFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > MAX_FILE_SIZE) {
      setError(`File is too large. Max size is ${formatBytes(MAX_FILE_SIZE)}.`);
      e.target.value = "";
      return;
    }
    setError("");
    setFile(f);
    e.target.value = "";
  };

  const handleSave = async () => {
    if (!form.title.trim()) {
      setError("Title is required.");
      return;
    }
    if (!editingId && !file) {
      setError("Please choose a file to upload.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      let { fileKey, fileName, fileSize, mimeType } = form;

      if (file) {
        setUploading(true);
        const urlRes = await fetch("/api/admin/upload-url", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ filename: file.name, contentType: file.type, folder: "files/downloads" }),
        });
        const { uploadUrl, key } = await urlRes.json();
        await fetch(uploadUrl, { method: "PUT", body: file, headers: { "Content-Type": file.type } });
        fileKey = key;
        fileName = file.name;
        fileSize = file.size;
        mimeType = file.type || "application/octet-stream";
        setUploading(false);
      }

      const payload = { ...form, fileKey, fileName, fileSize, mimeType };

      if (editingId) {
        await fetch("/api/admin/downloads", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...payload, id: editingId }),
        });
      } else {
        await fetch("/api/admin/downloads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      await fetchList(editingId ? page : 1, search);
      handleCancel();
    } catch {
      setError("Something went wrong while saving. Please try again.");
    } finally {
      setSaving(false);
      setUploading(false);
    }
  };

  const handleEdit = (d: DownloadFile) => {
    setEditingId(d.id);
    setForm({
      title: d.title,
      description: d.description,
      fileKey: d.fileKey,
      fileName: d.fileName,
      fileSize: d.fileSize,
      mimeType: d.mimeType,
    });
    setFile(null);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this file? This cannot be undone.")) return;
    await fetch(`/api/admin/downloads?id=${id}`, { method: "DELETE" });
    fetchList(page, search);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    setFile(null);
    setError("");
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-brand-950">Downloads</h1>
          <p className="text-gray-500 mt-1">Manage downloadable study material (PDFs, images, docs) shown on the Resources page.</p>
        </div>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-brand-950 hover:bg-brand-800 text-white px-5 py-2.5 rounded-xl font-bold transition-colors shadow-md"
          >
            <Plus size={18} /> Add File
          </button>
        )}
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 mb-8">
          <h2 className="text-lg font-black text-brand-950 mb-5">
            {editingId ? "Edit File" : "New File"}
          </h2>

          {error && <p className="text-red-500 text-sm mb-4 bg-red-50 p-3 rounded-lg">{error}</p>}

          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Title *</label>
              <input
                value={form.title}
                maxLength={TITLE_MAX}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. IMU CET Mock Test - Set 1"
                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-brand-500 outline-none text-sm"
              />
              <p className="text-xs text-gray-400 mt-1 text-right">{form.title.length}/{TITLE_MAX}</p>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">File *</label>
              <div
                onClick={() => fileRef.current?.click()}
                className="border-2 border-dashed border-gray-300 rounded-xl px-4 py-2.5 cursor-pointer hover:border-brand-500 transition-colors flex items-center gap-2 text-sm"
              >
                <Upload size={16} className="text-gray-400 shrink-0" />
                <span className="text-gray-600 truncate">
                  {file ? file.name : form.fileName || "Click to choose a file"}
                </span>
              </div>
              <input
                ref={fileRef}
                type="file"
                onChange={pickFile}
                className="hidden"
                accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.jpg,.jpeg,.png,.webp,.zip"
              />
              <p className="text-xs text-gray-400 mt-1">PDF, Word, Excel, PPT, images, ZIP — max {formatBytes(MAX_FILE_SIZE)}</p>
            </div>
          </div>
          <div className="mb-5">
            <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Description</label>
            <textarea
              value={form.description}
              maxLength={DESCRIPTION_MAX}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={4}
              placeholder="What this file contains, who it's for, etc."
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-brand-500 outline-none text-sm resize-none"
            />
            <p className="text-xs text-gray-400 mt-1 text-right">{form.description.length}/{DESCRIPTION_MAX}</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleSave}
              disabled={saving || uploading}
              className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-brand-950 px-6 py-2.5 rounded-xl font-black transition-colors disabled:opacity-60"
            >
              {saving || uploading ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
              {uploading ? "Uploading..." : saving ? "Saving..." : "Save File"}
            </button>
            <button onClick={handleCancel} className="flex items-center gap-2 border border-gray-300 text-gray-600 px-6 py-2.5 rounded-xl font-bold transition-colors hover:bg-gray-50">
              <X size={16} /> Cancel
            </button>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="relative mb-4 max-w-sm">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title or description..."
          className="w-full border border-gray-300 rounded-xl pl-10 pr-4 py-2.5 focus:ring-2 focus:ring-brand-500 outline-none text-sm"
        />
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 size={32} className="animate-spin text-brand-500" />
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
          <p className="text-gray-400 font-medium">
            {search ? "No files match your search." : 'No files yet. Click "Add File" to get started.'}
          </p>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden overflow-x-auto">
            <table className="w-full text-sm">
              <thead style={{ background: "#0f1f4a" }}>
                <tr>
                  {["Title", "Description", "Size", "Uploaded", "Actions"].map((h) => (
                    <th key={h} className="px-5 py-4 text-left text-xs font-black text-gray-300 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {items.map((d) => (
                  <tr key={d.id} className="hover:bg-gray-50 transition-colors align-top">
                    <td className="px-5 py-4 min-w-45">
                      <div className="font-semibold text-brand-950">{d.title}</div>
                      <a
                        href={`/api/downloads/${d.id}`}
                        className="text-blue-500 text-xs flex items-center gap-1 mt-1 hover:underline"
                      >
                        <FileDown size={11} /> {d.fileName}
                      </a>
                    </td>
                    <td className="px-5 py-4 text-gray-600 min-w-60 max-w-md whitespace-pre-wrap wrap-break-word">
                      {d.description || <span className="text-gray-300">—</span>}
                    </td>
                    <td className="px-5 py-4 text-gray-500 whitespace-nowrap">{formatBytes(d.fileSize)}</td>
                    <td className="px-5 py-4 text-gray-500 whitespace-nowrap">{new Date(d.uploadedAt).toLocaleDateString("en-IN")}</td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(d)} className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors">
                          <Pencil size={16} />
                        </button>
                        <button onClick={() => handleDelete(d.id)} className="p-2 rounded-lg text-red-500 hover:bg-red-50 transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4">
              <p className="text-xs text-gray-400">{total} file{total === 1 ? "" : "s"} total</p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => fetchList(page - 1, search)}
                  disabled={page <= 1}
                  className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="text-sm text-gray-600 font-medium">Page {page} of {totalPages}</span>
                <button
                  onClick={() => fetchList(page + 1, search)}
                  disabled={page >= totalPages}
                  className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
