import { NextResponse } from 'next/server';
import { getJsonFromS3, putJsonToS3 } from '@/lib/s3';
import { checkAdminAuth } from '@/lib/auth';
import { revalidateTag } from 'next/cache';



const KEY = 'data/contact-settings.json';

export async function GET() {
  if (!(await checkAdminAuth())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const data = await getJsonFromS3(KEY);
  return NextResponse.json(data ?? {});
}

export async function POST(request: Request) {
  if (!(await checkAdminAuth())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await request.json();
  await putJsonToS3(KEY, body);
  // Bust the public cache so contact page & footer show updated info immediately
  revalidateTag('contact-settings', 'max');
  return NextResponse.json({ success: true });
}
