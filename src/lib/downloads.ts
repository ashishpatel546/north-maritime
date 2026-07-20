/**
 * Shared types, limits, and pure helpers for the Downloads (study material)
 * feature. Used by both the public API route (src/app/api/downloads) and the
 * admin CRUD route (src/app/api/admin/downloads) so filtering/pagination
 * behaves identically in both places.
 */

export interface DownloadFile {
  id: string;
  title: string;
  description: string;
  fileKey: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  uploadedAt: string; // ISO timestamp, set once on upload
}

export const DOWNLOADS_PAGE_SIZE = 10;
export const DOWNLOAD_TITLE_MAX_LEN = 150;
export const DOWNLOAD_DESCRIPTION_MAX_LEN = 800;
export const DOWNLOAD_MAX_FILE_SIZE = 25 * 1024 * 1024; // 25 MB, mirrors the soft client-side limit

export interface PaginatedDownloads {
  items: DownloadFile[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/** Sort newest upload first — the default order everywhere this list is shown. */
export function sortByUploadedAtDesc(list: DownloadFile[]): DownloadFile[] {
  return [...list].sort(
    (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
  );
}

/**
 * Case-insensitive substring match against title + description, then slices
 * the requested page. Pure/cheap — safe to run per-request against an
 * already-cached in-memory list without touching S3 again.
 */
export function filterAndPaginateDownloads(
  all: DownloadFile[],
  { q, page, pageSize = DOWNLOADS_PAGE_SIZE }: { q?: string; page?: number; pageSize?: number }
): PaginatedDownloads {
  const query = (q ?? '').trim().toLowerCase();
  const filtered = query
    ? all.filter(
        (d) =>
          d.title.toLowerCase().includes(query) ||
          d.description.toLowerCase().includes(query)
      )
    : all;

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const clampedPage = Math.min(Math.max(1, page ?? 1), totalPages);
  const start = (clampedPage - 1) * pageSize;

  return {
    items: filtered.slice(start, start + pageSize),
    total,
    page: clampedPage,
    pageSize,
    totalPages,
  };
}

export function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
  return `${(bytes / 1024 ** i).toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}
