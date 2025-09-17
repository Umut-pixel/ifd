import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Configure transporter (Gmail). For production, use env vars and App Passwords.
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.MAIL_USER || 'umuteroltr097@gmail.com',
        pass: process.env.MAIL_PASS || '',
      },
    });

    const html = `
      <h2>IFD İletişim Formu - Yeni Mesaj</h2>
      <p><strong>Ad:</strong> ${name}</p>
      <p><strong>E-posta:</strong> ${email}</p>
      <p><strong>Telefon:</strong> ${phone || '-'}</p>
      <p><strong>Mesaj:</strong></p>
      <p style="white-space: pre-wrap">${message}</p>
    `;

    await transporter.sendMail({
      from: `IFD İletişim <${process.env.MAIL_USER || 'umuteroltr097@gmail.com'}>`,
      to: 'umuteroltr097@gmail.com',
      subject: 'IFD İletişim Formu - Yeni Mesaj',
      replyTo: email,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    const caughtError = error as unknown;
    return NextResponse.json({
      ok: false,
      error: caughtError instanceof Error ? caughtError.message : String(caughtError)
    }, { status: 500 });
  }
}


