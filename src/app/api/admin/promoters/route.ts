import { NextResponse } from 'next/server';
import { getJsonFromS3, putJsonToS3, getPresignedGetUrl } from '@/lib/s3';
import { checkAdminAuth } from '@/lib/auth';
import { revalidateTag } from 'next/cache';
import { randomUUID } from 'crypto';



const KEY = 'data/promoters.json';

function unauth() {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}

export async function GET() {
  if (!(await checkAdminAuth())) return unauth();
  const list = ((await getJsonFromS3<any[]>(KEY)) ?? []) as any[];
  // Generate presigned URLs for all images so admin can preview them
  const withUrls = await Promise.all(
    list.map(async (p) => ({
      ...p,
      imageUrl: p.imageKey ? await getPresignedGetUrl(p.imageKey) : null,
    }))
  );
  return NextResponse.json(withUrls);
}

export async function POST(request: Request) {
  if (!(await checkAdminAuth())) return unauth();
  const body = await request.json();
  const list = ((await getJsonFromS3<any[]>(KEY)) ?? []) as any[];
  const item = { ...body, id: randomUUID() };
  list.push(item);
  await putJsonToS3(KEY, list);
  revalidateTag('promoters', 'max');
  return NextResponse.json(item, { status: 201 });
}

export async function PUT(request: Request) {
  if (!(await checkAdminAuth())) return unauth();
  const body = await request.json();
  const list = ((await getJsonFromS3<any[]>(KEY)) ?? []) as any[];
  const idx = list.findIndex((p) => p.id === body.id);
  if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  list[idx] = body;
  await putJsonToS3(KEY, list);
  revalidateTag('promoters', 'max');
  return NextResponse.json(body);
}

export async function DELETE(request: Request) {
  if (!(await checkAdminAuth())) return unauth();
  const id = new URL(request.url).searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  const list = ((await getJsonFromS3<any[]>(KEY)) ?? []) as any[];
  await putJsonToS3(KEY, list.filter((p) => p.id !== id));
  revalidateTag('promoters', 'max');
  return NextResponse.json({ success: true });
}
