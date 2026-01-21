import { NextRequest, NextResponse } from 'next/server';

interface SubscriberData {
  email: string;
  subscribedAt: string;
}

// This would typically connect to a database, but for now we'll use a simple in-memory approach
// In production, integrate with Mailchimp, SendGrid, or your backend database
const subscribers: SubscriberData[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: 'Please provide a valid email address' },
        { status: 400 }
      );
    }

    // Check if email already subscribed
    if (subscribers.some((sub) => sub.email.toLowerCase() === email.toLowerCase())) {
      return NextResponse.json(
        { success: false, message: 'This email is already subscribed' },
        { status: 400 }
      );
    }

    // Add subscriber
    subscribers.push({
      email: email.toLowerCase(),
      subscribedAt: new Date().toISOString(),
    });

    // TODO: In production, integrate with email service
    // Example: await mailchimpClient.lists.members.create(listId, { email })
    // Or: await sendgridClient.contacts.put({ contacts: [{ email }] })

    console.log('New subscriber:', email);
    console.log('Total subscribers:', subscribers.length);

    return NextResponse.json(
      {
        success: true,
        message: 'Successfully subscribed! Check your email for updates on offers and latest news.',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Subscription error:', error);
    return NextResponse.json(
      { success: false, message: 'An error occurred. Please try again.' },
      { status: 500 }
    );
  }
}

// Optional: GET route to view subscriber count (for admin purposes)
export async function GET() {
  return NextResponse.json({
    totalSubscribers: subscribers.length,
    subscribers: subscribers.map((s) => ({ email: s.email, date: s.subscribedAt })),
  });
}
