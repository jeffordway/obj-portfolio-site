// src/app/api/contact/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { checkBotId } from 'botid/server';
import { processContactForm } from '@/lib/contact';

// Define the POST handler for the API route
export async function POST(request: NextRequest) {
  try {
    // Block spam bots. Vercel's BotID checks the visitor's browser (see
    // src/instrumentation-client.ts). If the check itself breaks, we log it and
    // let the message through, so a Vercel hiccup never takes the form down.
    try {
      const { isBot } = await checkBotId({
        // On your own computer there is no Vercel, so pretend it's a person
        developmentOptions: { bypass: 'HUMAN' },
      });
      if (isBot) {
        return NextResponse.json({ error: 'Message blocked.' }, { status: 403 });
      }
    } catch (botCheckError) {
      console.error('BotID check failed, allowing the message:', botCheckError);
    }

    // Parse the request body
    const body = await request.json();

    // Honeypot: real visitors never see or fill the "website" field.
    // Bots usually fill every field. Pretend it worked and send nothing.
    if (body && typeof body.website === 'string' && body.website.trim() !== '') {
      return NextResponse.json({ message: 'Email sent successfully!' }, { status: 200 });
    }

    // Process the contact form submission
    const result = await processContactForm(
      body,
      process.env.RESEND_API_KEY,
      process.env.CONTACT_FORM_FROM_EMAIL,
      process.env.CONTACT_FORM_TO_EMAIL
    );

    // Log the result
    if (result.success) {
      console.log('Email sent successfully:', result.data);
    } else {
      console.error('Failed to send email:', result.error);
    }

    // Return the appropriate response
    return NextResponse.json(
      result.success
        ? { message: 'Email sent successfully!' }
        : {
            error: result.error?.message,
            // Field errors help the visitor fix the form. Server errors stay in the logs.
            details: result.status === 400 ? result.error?.details : undefined,
          },
      { status: result.status }
    );

  } catch (err) {
    // Handle unexpected errors
    console.error('API Route Error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}