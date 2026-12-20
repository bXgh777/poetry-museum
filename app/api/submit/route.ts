import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, category, title, content } = body;

    if (!name || !email || !content) {
      return NextResponse.json(
        { error: 'Name, email, and content are required.' },
        { status: 400 }
      );
    }

    // Logs every reader submission in your server terminal right away
    console.log('--- NEW READER SUBMISSION FOR WEEKLY ARTICLE ---');
    console.log({ name, email, category, title, content, receivedAt: new Date().toISOString() });

    // Optional: Connect Resend (npm install resend) to forward straight to your email inbox:
    // if (process.env.RESEND_API_KEY) {
    //   await fetch('https://resend.com', {
    //     method: 'POST',
    //     headers: {
    //       Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
    //       'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify({
    //       from: 'Atelier Desk <onboarding@resend.dev>',
    //       to: 'your-email@example.com',
    //       subject: `[Atelier Submission] ${category}: ${title || 'Untitled'} by ${name}`,
    //       text: `From: ${name} (${email})\nCategory: ${category}\nTitle: ${title}\n\n${content}`,
    //     }),
    //   });
    // }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 500 });
  }
}

