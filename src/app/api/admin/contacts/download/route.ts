import { NextResponse } from 'next/server';
import { getRawFromS3 } from '@/lib/s3';
import { checkAdminAuth } from '@/lib/auth';



/** GET /api/admin/contacts/download?month=2026-07 — stream CSV for download */
export async function GET(request: Request) {
  if (!(await checkAdminAuth())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const month = new URL(request.url).searchParams.get('month');
  if (!month || !/^\d{4}-\d{2}$/.test(month)) {
    return NextResponse.json({ error: 'Invalid month format. Use YYYY-MM' }, { status: 400 });
  }

  const key = `data/contacts/${month}.csv`;
  const csv = await getRawFromS3(key);

  if (csv === null) {
    return NextResponse.json({ error: 'No data for this month' }, { status: 404 });
  }

  return new NextResponse(csv, {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': `attachment; filename="contacts-${month}.csv"`,
    },
  });
}
