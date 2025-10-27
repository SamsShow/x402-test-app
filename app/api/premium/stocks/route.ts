import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  console.log('[Stocks API] Request received - payment verified!');
  
  return NextResponse.json({
    market: 'NASDAQ',
    lastUpdate: new Date().toISOString(),
    stocks: [
      {
        symbol: 'AAPL',
        name: 'Apple Inc.',
        price: 178.42,
        change: +2.34,
        changePercent: +1.33,
        volume: 52341000
      },
      {
        symbol: 'GOOGL',
        name: 'Alphabet Inc.',
        price: 141.80,
        change: -1.20,
        changePercent: -0.84,
        volume: 28934000
      },
      {
        symbol: 'MSFT',
        name: 'Microsoft Corporation',
        price: 378.91,
        change: +5.67,
        changePercent: +1.52,
        volume: 31245000
      },
      {
        symbol: 'TSLA',
        name: 'Tesla, Inc.',
        price: 242.84,
        change: -3.45,
        changePercent: -1.40,
        volume: 98234000
      }
    ],
    indices: {
      nasdaq: { value: 14523.45, change: +124.32 },
      sp500: { value: 4567.89, change: +45.67 },
      dow: { value: 35234.12, change: +234.56 }
    }
  });
}

