import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  console.log('[Health API] Request received - no payment required');
  
  return NextResponse.json({
    status: 'healthy',
    service: 'x402-test-api',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: '1.0.0',
    message: 'This endpoint is free and does not require payment'
  });
}

