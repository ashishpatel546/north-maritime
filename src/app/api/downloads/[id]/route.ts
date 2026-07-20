import { NextResponse } from 'next/server';
import { getDownloads } from '@/lib/data';
import { getPresignedDownloadUrl } from '@/lib/s3';

/**
 * Public download endpoint. Looks up the file in the cached metadata list,
 * then mints a short-lived presigned S3 URL (forcing "Save As" via
 * Content-Disposition) and redirects to it. The metadata list itself can
 * stay cached indefinitely — only this redirect is generated fresh per click.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const all = await getDownloads();
  const file = all.find((d) => d.id === id);

  if (!file) {
    return NextResponse.json({ error: 'File not found' }, { status: 404 });
  }

  const url = await getPresignedDownloadUrl(file.fileKey, file.fileName);
  return NextResponse.redirect(url);
}
