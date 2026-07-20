import { NextResponse } from 'next/server';
import { getJsonFromS3, putJsonToS3, deleteS3Object } from '@/lib/s3';
import { checkAdminAuth } from '@/lib/auth';
import { revalidateTag } from 'next/cache';
import { randomUUID } from 'crypto';
import {
  type DownloadFile,
  DOWNLOAD_TITLE_MAX_LEN,
  DOWNLOAD_DESCRIPTION_MAX_LEN,
  filterAndPaginateDownloads,
  sortByUploadedAtDesc,
} from '@/lib/downloads';

const KEY = 'data/downloads.json';

function unauth() {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}

/** Reads the raw (uncached) list — admin edits must always see fresh data. */
async function readList(): Promise<DownloadFile[]> {
  return (await getJsonFromS3<DownloadFile[]>(KEY)) ?? [];
}

export async function GET(request: Request) {
  if (!(await checkAdminAuth())) return unauth();
  const url = new URL(request.url);
  const q = url.searchParams.get('q') ?? undefined;
  const page = Number(url.searchParams.get('page') ?? '1') || 1;

  const all = sortByUploadedAtDesc(await readList());
  return NextResponse.json(filterAndPaginateDownloads(all, { q, page }));
}

export async function POST(request: Request) {
  if (!(await checkAdminAuth())) return unauth();
  const body = await request.json();

  if (!body.title || !body.fileKey || !body.fileName) {
    return NextResponse.json({ error: 'Title and file are required.' }, { status: 400 });
  }

  const list = await readList();
  const item: DownloadFile = {
    id: randomUUID(),
    title: String(body.title).slice(0, DOWNLOAD_TITLE_MAX_LEN),
    description: String(body.description ?? '').slice(0, DOWNLOAD_DESCRIPTION_MAX_LEN),
    fileKey: body.fileKey,
    fileName: body.fileName,
    fileSize: Number(body.fileSize) || 0,
    mimeType: body.mimeType ?? 'application/octet-stream',
    uploadedAt: new Date().toISOString(),
  };

  list.push(item);
  await putJsonToS3(KEY, list);
  revalidateTag('downloads', 'max');
  return NextResponse.json(item, { status: 201 });
}

export async function PUT(request: Request) {
  if (!(await checkAdminAuth())) return unauth();
  const body = await request.json();
  const list = await readList();
  const idx = list.findIndex((d) => d.id === body.id);
  if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const existing = list[idx];
  const fileReplaced = Boolean(body.fileKey && body.fileKey !== existing.fileKey);

  const updated: DownloadFile = {
    ...existing,
    title: String(body.title ?? existing.title).slice(0, DOWNLOAD_TITLE_MAX_LEN),
    description: String(body.description ?? existing.description).slice(
      0,
      DOWNLOAD_DESCRIPTION_MAX_LEN
    ),
    fileKey: body.fileKey ?? existing.fileKey,
    fileName: body.fileName ?? existing.fileName,
    fileSize: body.fileSize !== undefined ? Number(body.fileSize) || 0 : existing.fileSize,
    mimeType: body.mimeType ?? existing.mimeType,
    // Replacing the actual file counts as a fresh upload for ordering purposes;
    // editing just the title/description does not bump it.
    uploadedAt: fileReplaced ? new Date().toISOString() : existing.uploadedAt,
  };

  list[idx] = updated;
  await putJsonToS3(KEY, list);

  if (fileReplaced) {
    await deleteS3Object(existing.fileKey).catch(() => {});
  }

  revalidateTag('downloads', 'max');
  return NextResponse.json(updated);
}

export async function DELETE(request: Request) {
  if (!(await checkAdminAuth())) return unauth();
  const id = new URL(request.url).searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });

  const list = await readList();
  const item = list.find((d) => d.id === id);
  await putJsonToS3(
    KEY,
    list.filter((d) => d.id !== id)
  );
  revalidateTag('downloads', 'max');

  if (item?.fileKey) {
    await deleteS3Object(item.fileKey).catch(() => {});
  }

  return NextResponse.json({ success: true });
}
