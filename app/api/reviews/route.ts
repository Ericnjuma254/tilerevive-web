import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  console.log('Received review submission:', body);

  // In a real application, you would save this to a database.
  // For now, we just return a success response.

  return NextResponse.json({ message: 'Review submitted successfully!' }, { status: 200 });
}
