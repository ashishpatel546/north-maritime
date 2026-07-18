import { NextResponse } from 'next/server';
import { getUploadPresignedUrl } from '@/lib/s3';
import { checkAdminAuth } from '@/lib/auth';
import { randomUUID } from 'crypto';



export async function POST(request: Request) {
  if (!(await checkAdminAuth())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { filename, contentType, folder } = await request.json();
  if (!filename || !contentType) {
    return NextResponse.json({ error: 'Missing filename or contentType' }, { status: 400 });
  }

  const ext = filename.split('.').pop();
  const key = `${folder ?? 'images/uploads'}/${randomUUID()}.${ext}`;
  const uploadUrl = await getUploadPresignedUrl(key, contentType);

  return NextResponse.json({ uploadUrl, key });
}
