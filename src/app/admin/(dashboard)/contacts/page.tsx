"use client";

import { useState, useEffect } from "react";
import { Download, FileText, Loader2, Calendar } from "lucide-react";

export default function ContactsAdmin() {
  const [months, setMonths] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/contacts")
      .then((r) => r.json())
      .then((d) => { setMonths(d.months ?? []); setLoading(false); });
  }, []);

  const handleDownload = async (month: string) => {
    setDownloading(month);
    const res = await fetch(`/api/admin/contacts/download?month=${month}`);
    if (!res.ok) { alert("No data for this month."); setDownloading(null); return; }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `contacts-${month}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setDownloading(null);
  };

  const formatMonth = (m: string) => {
    const [y, mo] = m.split("-");
    return new Date(parseInt(y), parseInt(mo) - 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-black text-brand-950">Enquiries</h1>
        <p className="text-gray-500 mt-1">Download contact form submissions by month as CSV files.</p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 mb-8 flex items-start gap-3">
        <FileText size={20} className="text-blue-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-blue-900 font-bold text-sm">How it works</p>
          <p className="text-blue-700 text-sm mt-1">
            Every time a candidate submits the contact form, their details are saved to a monthly CSV file in S3.
            Click "Download" to export any month's data as a spreadsheet.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 size={32} className="animate-spin text-brand-500" /></div>
      ) : months.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
          <Calendar size={48} className="text-gray-300 mx-auto mb-4" />
          <p className="text-gray-400 font-medium">No submissions yet.</p>
          <p className="text-gray-400 text-sm mt-1">Data will appear here once candidates submit the contact form.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead style={{ background: "#0f1f4a" }}>
              <tr>
                <th className="px-6 py-4 text-left text-xs font-black text-gray-300 uppercase tracking-wider">Month</th>
                <th className="px-6 py-4 text-left text-xs font-black text-gray-300 uppercase tracking-wider">File</th>
                <th className="px-6 py-4 text-left text-xs font-black text-gray-300 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {months.map((m) => (
                <tr key={m} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-brand-950">{formatMonth(m)}</td>
                  <td className="px-6 py-4 text-gray-400 text-xs font-mono">contacts-{m}.csv</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleDownload(m)}
                      disabled={downloading === m}
                      className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-brand-950 px-4 py-2 rounded-lg font-black text-xs transition-colors disabled:opacity-60"
                    >
                      {downloading === m ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
                      {downloading === m ? "Downloading..." : "Download CSV"}
                    </button>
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
