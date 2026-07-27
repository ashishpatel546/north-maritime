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
      <div className="max-w-3xl mb-10">
        <p className="bearing text-brass-600 mb-4">The Chart Locker — Downloads</p>
        <h2 className="nameplate font-bold text-ink-950 text-2xl md:text-4xl leading-tight mb-4">
          Study material downloads
        </h2>
        <p className="text-mist-600 text-lg leading-relaxed">
          Mock tests, guides, and reference documents you can download directly.
        </p>
      </div>

      <div className="relative max-w-md mb-8">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-mist-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search files by title or description..."
          className="w-full ring-1 ring-ink-950/10 bg-white rounded-full pl-12 pr-4 py-3.5 shadow-sm focus:ring-2 focus:ring-brass-600 outline-none text-sm"
        />
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 size={28} className="animate-spin text-brass-600" />
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl ring-1 ring-ink-950/8 border border-dashed border-ink-950/15">
          <FileX2 size={36} className="text-mist-400 mx-auto mb-3" />
          <p className="text-mist-600 font-medium">
            {search ? "No files match your search." : "No downloadable files yet."}
          </p>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-2xl shadow-sm ring-1 ring-ink-950/8 overflow-hidden overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-paper border-b border-ink-950/8">
                <tr>
                  <th className="bearing px-6 py-4 text-left text-mist-600">Title</th>
                  <th className="bearing px-6 py-4 text-left text-mist-600">Description</th>
                  <th className="bearing px-6 py-4 text-left text-mist-600 whitespace-nowrap">Uploaded</th>
                  <th className="bearing px-6 py-4 text-left text-mist-600">Download</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-950/6">
                {items.map((d) => (
                  <tr key={d.id} className="hover:bg-paper/70 transition-colors align-top">
                    <td className="px-6 py-5 font-semibold text-ink-950 min-w-40">
                      {d.title}
                      {d.fileSize > 0 && (
                        <div className="font-mono text-xs font-normal text-mist-400 mt-1">{formatBytes(d.fileSize)}</div>
                      )}
                    </td>
                    <td className="px-6 py-5 text-mist-600 min-w-65 max-w-lg whitespace-pre-wrap wrap-break-word">
                      {d.description || <span className="text-mist-400">—</span>}
                    </td>
                    <td className="px-6 py-5 font-mono text-xs text-mist-600 whitespace-nowrap">
                      {new Date(d.uploadedAt).toLocaleDateString("en-IN")}
                    </td>
                    <td className="px-6 py-5">
                      <a
                        href={`/api/downloads/${d.id}`}
                        className="inline-flex items-center gap-2 bg-ink-950 hover:bg-ink-800 text-white transition-colors px-4 py-2.5 rounded-full font-semibold text-xs whitespace-nowrap"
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
              <p className="font-mono text-xs text-mist-400">{total} file{total === 1 ? "" : "s"} total</p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => fetchList(page - 1, search)}
                  disabled={page <= 1}
                  className="p-2 rounded-full ring-1 ring-ink-950/10 bg-white text-mist-600 hover:bg-paper disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="text-sm text-mist-600 font-medium">Page {page} of {totalPages}</span>
                <button
                  onClick={() => fetchList(page + 1, search)}
                  disabled={page >= totalPages}
                  className="p-2 rounded-full ring-1 ring-ink-950/10 bg-white text-mist-600 hover:bg-paper disabled:opacity-40 disabled:cursor-not-allowed"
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
