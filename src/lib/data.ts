/**
 * Cached data layer for public-facing content.
 *
 * Uses Next.js 16's 'use cache' directive so that S3 is only hit on the
 * first request (or after an admin save triggers revalidateTag).
 *
 * Cache tags:
 *   'contact-settings'  →  admin/contact-settings route invalidates this
 *   'promoters'         →  admin/promoters route invalidates this
 *   'resources'         →  admin/resources route invalidates this
 *   'downloads'         →  admin/downloads route invalidates this
 */

import { cacheLife, cacheTag } from 'next/cache';
import { getJsonFromS3, getPresignedGetUrl } from './s3';
import { type DownloadFile, sortByUploadedAtDesc } from './downloads';

// ── Types ────────────────────────────────────────────────────────────────────

export interface ContactSettings {
  phone: string;
  whatsappPhone: string;
  email: string;
  address: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
}

export interface Promoter {
  id: string;
  name: string;
  designation: string;
  bio: string;
  imageKey?: string;
  imageUrl?: string; // resolved at fetch time via presigned URL
}

export type ResourceType = 'EXAM' | 'INFORMATION' | 'OTHERS';

export interface Resource {
  id: string;
  title: string;
  link: string;
  description: string;
  type: ResourceType;
  lastDate?: string;
}

// ── Defaults ─────────────────────────────────────────────────────────────────

const DEFAULT_CONTACT: ContactSettings = {
  phone: '9711741487',
  whatsappPhone: '919711741487',
  email: 'info@northmaritime.in',
  address: 'New Delhi, India (Online sessions available pan-India)',
  facebookUrl: '',
  instagramUrl: '',
  youtubeUrl: '',
};

// ── Cached fetchers ───────────────────────────────────────────────────────────

/**
 * Returns the saved contact/address settings, falling back to defaults.
 * Cached until admin saves new settings (revalidateTag 'contact-settings').
 */
export async function getContactSettings(): Promise<ContactSettings> {
  'use cache';
  cacheLife('max');
  cacheTag('contact-settings');
  const raw = await getJsonFromS3<ContactSettings>('data/contact-settings.json');
  return { ...DEFAULT_CONTACT, ...raw };
}

/**
 * Returns all promoters with presigned image URLs.
 * Cached until admin adds/edits/deletes a promoter (revalidateTag 'promoters').
 */
export async function getPromoters(): Promise<Promoter[]> {
  'use cache';
  // Presigned URLs below are valid for 7 days; expire the cache entry after 5
  // so a cached URL can never outlive its signature.
  cacheLife({ stale: 300, revalidate: 86400, expire: 432000 });
  cacheTag('promoters');
  const list = (await getJsonFromS3<Promoter[]>('data/promoters.json')) ?? [];
  // Resolve presigned URLs so the public page can render images immediately
  return Promise.all(
    list.map(async (p) => ({
      ...p,
      imageUrl: p.imageKey ? await getPresignedGetUrl(p.imageKey, 604800) : undefined,
    }))
  );
}

/**
 * Returns all resources.
 * Cached until admin adds/edits/deletes a resource (revalidateTag 'resources').
 */
export async function getResources(): Promise<Resource[]> {
  'use cache';
  cacheLife('max');
  cacheTag('resources');
  return (await getJsonFromS3<Resource[]>('data/resources.json')) ?? [];
}

/**
 * Returns only EXAM-type resources whose last date has not yet passed.
 * Derived from getResources() — shares the same cache entry.
 */
export async function getActiveExamResources(): Promise<Resource[]> {
  'use cache';
  // The lastDate filter compares against "now", so re-run hourly; this hits
  // the inner getResources() cache, not S3.
  cacheLife('hours');
  cacheTag('resources');
  const all = await getResources();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return all.filter(
    (r) => r.type === 'EXAM' && (!r.lastDate || new Date(r.lastDate) >= today)
  );
}

/**
 * Returns all downloadable study-material files, newest upload first.
 * Cached until admin adds/edits/deletes a file (revalidateTag 'downloads').
 * Search and pagination are applied on top of this cached list per-request
 * (see /api/downloads) rather than being part of the cache key, so S3 is
 * only hit once no matter how many distinct searches/pages are requested.
 */
export async function getDownloads(): Promise<DownloadFile[]> {
  'use cache';
  cacheLife('max');
  cacheTag('downloads');
  const list = (await getJsonFromS3<DownloadFile[]>('data/downloads.json')) ?? [];
  return sortByUploadedAtDesc(list);
}
