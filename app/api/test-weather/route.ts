import { NextResponse } from 'next/server';
import { x402axios } from '@adipundir/aptos-x402';

export const dynamic = 'force-dynamic';

export async function POST() {
  try {
    const response = await x402axios({
      privateKey: process.env.DEMO_PRIVATE_KEY!,
      url: 'http://localhost:3001/api/premium/weather',
      method: 'GET'
    });

    return NextResponse.json({
      success: true,
      data: response.data,
      paymentInfo: response.paymentInfo
    });
  } catch (error: any) {
    console.error('Weather test error:', error);
    return NextResponse.json({
      success: false,
      error: error.message || 'Request failed'
    }, { status: 500 });
  }
}

