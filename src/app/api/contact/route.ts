import { NextResponse } from 'next/server';
import { appendCsvRow } from '@/lib/s3';
import { getContactSettings } from '@/lib/data';



export async function POST(request: Request) {
  try {
    const { name, email, phone, message } = await request.json();

    if (!name || !email || !phone || !message) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    // Build month key: data/contacts/YYYY-MM.csv
    const now = new Date();
    const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const key = `data/contacts/${month}.csv`;

    await appendCsvRow(key, {
      timestamp: now.toISOString(),
      name,
      email,
      phone,
      message,
    });

    // Return WhatsApp link for client to open
    const { whatsappPhone: waPhone } = await getContactSettings();
    const text = encodeURIComponent(
      `Hello North Maritime,\n\nMy name is ${name}.\nEmail: ${email}\nPhone: ${phone}\n\n${message}`
    );
    const whatsappUrl = `https://wa.me/${waPhone}?text=${text}`;

    return NextResponse.json({ success: true, whatsappUrl });
  } catch (error) {
    console.error('[/api/contact] Error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
