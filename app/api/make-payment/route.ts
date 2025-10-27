import { NextRequest, NextResponse } from 'next/server';
import { x402axios } from '@adipundir/aptos-x402';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const { endpoint } = await request.json();
    
    const response = await x402axios({
      privateKey: process.env.DEMO_PRIVATE_KEY!,
      url: endpoint,
      method: 'GET'
    });

    return NextResponse.json({
      success: true,
      data: response.data,
      paymentInfo: response.paymentInfo
    });
  } catch (error: any) {
    console.error('Payment error:', error);
    return NextResponse.json({
      success: false,
      error: error.message || 'Request failed'
    }, { status: 500 });
  }
}
