import { NextResponse } from 'next/server';
import { getDownloads } from '@/lib/data';
import { filterAndPaginateDownloads } from '@/lib/downloads';

/**
 * Public, unauthenticated list endpoint backing the Downloads section on
 * /resources. Reads from the cached getDownloads() list (see src/lib/data.ts)
 * so repeated searches/page changes don't re-hit S3 — only the initial
 * request per cache period does.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const q = url.searchParams.get('q') ?? undefined;
  const page = Number(url.searchParams.get('page') ?? '1') || 1;

  const all = await getDownloads();
  const result = filterAndPaginateDownloads(all, { q, page });

  return NextResponse.json(result);
}
