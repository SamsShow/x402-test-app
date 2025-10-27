import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  console.log('[Weather API] Request received - payment verified!');
  
  return NextResponse.json({
    location: 'San Francisco',
    temperature: 72,
    condition: 'Sunny',
    humidity: 65,
    windSpeed: 12,
    forecast: [
      { day: 'Monday', high: 73, low: 58, condition: 'Sunny' },
      { day: 'Tuesday', high: 70, low: 55, condition: 'Partly Cloudy' },
      { day: 'Wednesday', high: 68, low: 54, condition: 'Cloudy' },
      { day: 'Thursday', high: 71, low: 56, condition: 'Sunny' },
      { day: 'Friday', high: 74, low: 59, condition: 'Sunny' },
      { day: 'Saturday', high: 75, low: 60, condition: 'Clear' },
      { day: 'Sunday', high: 73, low: 58, condition: 'Partly Cloudy' }
    ],
    timestamp: new Date().toISOString()
  });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  
  console.log('[Weather API] POST request received - payment verified!');
  console.log('[Weather API] Request body:', body);
  
  return NextResponse.json({
    message: 'Weather data updated',
    location: body.location || 'San Francisco',
    status: 'success',
    timestamp: new Date().toISOString()
  });
}

