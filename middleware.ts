import { paymentMiddleware } from '@adipundir/aptos-x402';

export const middleware = paymentMiddleware(
  process.env.PAYMENT_RECIPIENT_ADDRESS!,
  {
    '/api/premium/weather': {
      price: '1000000', // 0.01 APT
      network: 'testnet',
      config: {
        description: 'Premium weather data with 7-day forecast'
      }
    },
    '/api/premium/stocks': {
      price: '5000000', // 0.05 APT
      network: 'testnet',
      config: {
        description: 'Real-time stock market data and analysis'
      }
    }
  },
  {
    url: process.env.FACILITATOR_URL!
  }
);

export const config = {
  matcher: ['/api/premium/:path*']
};

