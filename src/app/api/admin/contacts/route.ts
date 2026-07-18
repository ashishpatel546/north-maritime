import { NextResponse } from 'next/server';
import { listS3Objects, getRawFromS3 } from '@/lib/s3';
import { checkAdminAuth } from '@/lib/auth';

// Force hot reload
const PREFIX = 'data/contacts/';

function unauth() {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}

/** GET /api/admin/contacts — list available months */
export async function GET() {
  if (!(await checkAdminAuth())) return unauth();

  const keys = await listS3Objects(PREFIX);
  const months = keys
    .map((k) => k.replace(PREFIX, '').replace('.csv', ''))
    .filter(Boolean)
    .sort()
    .reverse();

  return NextResponse.json({ months });
}
