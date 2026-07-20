"use client";

import { useState, useEffect, useCallback } from "react";
import { Search, Download, Loader2, ChevronLeft, ChevronRight, FileX2 } from "lucide-react";
import { type DownloadFile, formatBytes } from "@/lib/downloads";

export default function DownloadsSection() {
  const [items, setItems] = useState<DownloadFile[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false);

  const fetchList = useCallback(async (p: number, q: string) => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(p) });
    if (q) params.set("q", q);
    const res = await fetch(`/api/downloads?${params}`);
    if (res.ok) {
      const data = await res.json();
      setItems(data.items);
      setTotal(data.total);
      setTotalPages(data.totalPages);
      setPage(data.page);
    }
    setLoading(false);
    setLoaded(true);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => fetchList(1, search), 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  // Don't show the whole section on the (rare) empty, unsearched, first-load state
  if (loaded && total === 0 && !search) return null;

  return (
    <div className="mt-20">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <p className="text-yellow-500 font-black uppercase tracking-widest text-sm mb-3">Downloads</p>
        <h2 className="text-3xl md:text-4xl font-black text-brand-950 mb-4">Study Material Downloads</h2>
        <p className="text-gray-600 leading-relaxed">
          Mock tests, guides, and reference documents you can download directly.
        </p>
      </div>

      <div className="relative max-w-md mx-auto mb-8">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search files by title or description..."
          className="w-full border border-gray-200 bg-white rounded-2xl pl-12 pr-4 py-3.5 shadow-sm focus:ring-2 focus:ring-brand-500 outline-none text-sm"
        />
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 size={28} className="animate-spin text-brand-500" />
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-gray-200">
          <FileX2 size={36} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400 font-medium">
            {search ? "No files match your search." : "No downloadable files yet."}
          </p>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-black text-gray-500 uppercase tracking-wider">Title</th>
                  <th className="px-6 py-4 text-left text-xs font-black text-gray-500 uppercase tracking-wider">Description</th>
                  <th className="px-6 py-4 text-left text-xs font-black text-gray-500 uppercase tracking-wider whitespace-nowrap">Uploaded</th>
                  <th className="px-6 py-4 text-left text-xs font-black text-gray-500 uppercase tracking-wider">Download</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {items.map((d) => (
                  <tr key={d.id} className="hover:bg-gray-50/70 transition-colors align-top">
                    <td className="px-6 py-5 font-bold text-brand-950 min-w-40">
                      {d.title}
                      {d.fileSize > 0 && (
                        <div className="text-xs font-normal text-gray-400 mt-1">{formatBytes(d.fileSize)}</div>
                      )}
                    </td>
                    <td className="px-6 py-5 text-gray-600 min-w-65 max-w-lg whitespace-pre-wrap wrap-break-word">
                      {d.description || <span className="text-gray-300">—</span>}
                    </td>
                    <td className="px-6 py-5 text-gray-500 whitespace-nowrap">
                      {new Date(d.uploadedAt).toLocaleDateString("en-IN")}
                    </td>
                    <td className="px-6 py-5">
                      <a
                        href={`/api/downloads/${d.id}`}
                        className="inline-flex items-center gap-2 bg-brand-950 hover:bg-brand-800 text-white transition-colors px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap"
                      >
                        <Download size={14} /> Download
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-6">
              <p className="text-xs text-gray-400">{total} file{total === 1 ? "" : "s"} total</p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => fetchList(page - 1, search)}
                  disabled={page <= 1}
                  className="p-2 rounded-lg border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="text-sm text-gray-600 font-medium">Page {page} of {totalPages}</span>
                <button
                  onClick={() => fetchList(page + 1, search)}
                  disabled={page >= totalPages}
                  className="p-2 rounded-lg border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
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
