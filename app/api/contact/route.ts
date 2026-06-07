import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  business: z.string().optional(),
  projectType: z.string().min(1),
  message: z.string().min(20),
  honeypot: z.string().max(0).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = schema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
    }

    const { name, email, business, projectType, message, honeypot } = result.data;

    // Reject bots silently
    if (honeypot && honeypot.length > 0) {
      return NextResponse.json({ success: true });
    }

    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const CONTACT_EMAIL = process.env.CONTACT_EMAIL || 'webdevopsuhaib@gmail.com';

    if (RESEND_API_KEY) {
      // Use Resend if API key is configured
      const emailBody = {
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: [CONTACT_EMAIL],
        subject: `New inquiry from ${name} — ${projectType}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <table>
            <tr><td><strong>Name:</strong></td><td>${name}</td></tr>
            <tr><td><strong>Email:</strong></td><td>${email}</td></tr>
            ${business ? `<tr><td><strong>Business:</strong></td><td>${business}</td></tr>` : ''}
            <tr><td><strong>Project Type:</strong></td><td>${projectType}</td></tr>
          </table>
          <h3>Message:</h3>
          <p>${message.replace(/\n/g, '<br>')}</p>
          <hr>
          <p><small>Sent from shaiksuhaib.dev contact form</small></p>
        `,
        replyTo: email,
      };

      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailBody),
      });

      if (!res.ok) {
        throw new Error('Email send failed');
      }
    } else {
      // No email service configured — log to console (for development)
      console.log('Contact form submission:', { name, email, business, projectType, message });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
