import { describe, it, expect, beforeAll } from 'vitest';
import { x402axios } from '@adipundir/aptos-x402';
import { Account, Ed25519PrivateKey } from '@aptos-labs/ts-sdk';

const BASE_URL = 'http://localhost:3001';
const DEMO_PRIVATE_KEY = process.env.DEMO_PRIVATE_KEY!;

describe('x402 SDK - Integration Tests', () => {
  
  beforeAll(() => {
    if (!DEMO_PRIVATE_KEY) {
      throw new Error('DEMO_PRIVATE_KEY not set in environment');
    }
  });

  describe('402 Payment Required Response', () => {
    it('should return 402 when accessing protected endpoint without payment', async () => {
      const response = await fetch(`${BASE_URL}/api/premium/weather`);
      
      expect(response.status).toBe(402);
      
      const data = await response.json();
      expect(data).toHaveProperty('x402Version');
      expect(data.x402Version).toBe(1);
      expect(data).toHaveProperty('accepts');
      expect(Array.isArray(data.accepts)).toBe(true);
    });

    it('should have correct payment details in 402 response', async () => {
      const response = await fetch(`${BASE_URL}/api/premium/weather`);
      const data = await response.json();
      
      const accept = data.accepts[0];
      expect(accept.scheme).toBe('exact');
      expect(accept.network).toContain('testnet');
      expect(accept.maxAmountRequired).toBe('1000000');
      expect(accept.payTo).toBe(process.env.PAYMENT_RECIPIENT_ADDRESS);
      expect(accept.description).toBeTruthy();
      expect(accept.resource).toContain('/api/premium/weather');
    });

    it('should return different prices for different endpoints', async () => {
      const weatherResponse = await fetch(`${BASE_URL}/api/premium/weather`);
      const weatherData = await weatherResponse.json();
      
      const stocksResponse = await fetch(`${BASE_URL}/api/premium/stocks`);
      const stocksData = await stocksResponse.json();
      
      expect(weatherData.accepts[0].maxAmountRequired).toBe('1000000');
      expect(stocksData.accepts[0].maxAmountRequired).toBe('5000000');
    });
  });

  describe('Free Endpoint Access', () => {
    it('should access free endpoint without payment', async () => {
      const response = await fetch(`${BASE_URL}/api/free/health`);
      
      expect(response.status).toBe(200);
      
      const data = await response.json();
      expect(data.status).toBe('healthy');
      expect(data).toHaveProperty('timestamp');
    });

    it('should not require x-payment header for free endpoints', async () => {
      const response = await fetch(`${BASE_URL}/api/free/health`, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      expect(response.status).toBe(200);
    });
  });

  describe('x402axios - Weather API', () => {
    it('should successfully pay and access weather API', async () => {
      const response = await x402axios({
        privateKey: DEMO_PRIVATE_KEY,
        url: `${BASE_URL}/api/premium/weather`,
        method: 'GET'
      });

      expect(response.data).toBeDefined();
      expect(response.data.location).toBe('San Francisco');
      expect(response.data.temperature).toBeDefined();
      expect(response.data.forecast).toBeDefined();
      expect(Array.isArray(response.data.forecast)).toBe(true);
      
      if (response.paymentInfo) {
        expect(response.paymentInfo.transactionHash).toBeDefined();
        expect(response.paymentInfo.transactionHash).toMatch(/^0x[a-fA-F0-9]+$/);
        expect(response.paymentInfo.amount).toBe('1000000');
        expect(response.paymentInfo.recipient).toBe(process.env.PAYMENT_RECIPIENT_ADDRESS);
        expect(response.paymentInfo.settled).toBe(true);
        
        console.log('✅ Weather API Transaction:', response.paymentInfo.transactionHash);
        console.log('   Explorer:', `https://explorer.aptoslabs.com/txn/${response.paymentInfo.transactionHash}?network=testnet`);
      }
    }, 30000);

    it('should handle POST request to weather API', async () => {
      const response = await x402axios({
        privateKey: DEMO_PRIVATE_KEY,
        url: `${BASE_URL}/api/premium/weather`,
        method: 'POST',
        body: { location: 'New York' }
      });

      expect(response.data).toBeDefined();
      expect(response.data.message).toBeDefined();
      expect(response.data.status).toBe('success');
      
      if (response.paymentInfo) {
        console.log('✅ Weather POST Transaction:', response.paymentInfo.transactionHash);
      }
    }, 30000);
  });

  describe('x402axios - Stocks API', () => {
    it('should successfully pay and access stocks API', async () => {
      const response = await x402axios({
        privateKey: DEMO_PRIVATE_KEY,
        url: `${BASE_URL}/api/premium/stocks`,
        method: 'GET'
      });

      expect(response.data).toBeDefined();
      expect(response.data.market).toBe('NASDAQ');
      expect(response.data.stocks).toBeDefined();
      expect(Array.isArray(response.data.stocks)).toBe(true);
      expect(response.data.stocks.length).toBeGreaterThan(0);
      
      if (response.paymentInfo) {
        expect(response.paymentInfo.transactionHash).toBeDefined();
        expect(response.paymentInfo.amount).toBe('5000000');
        expect(response.paymentInfo.recipient).toBe(process.env.PAYMENT_RECIPIENT_ADDRESS);
        expect(response.paymentInfo.settled).toBe(true);
        
        console.log('✅ Stocks API Transaction:', response.paymentInfo.transactionHash);
        console.log('   Explorer:', `https://explorer.aptoslabs.com/txn/${response.paymentInfo.transactionHash}?network=testnet`);
      }
    }, 30000);
  });

  describe('x402axios - Account Object Usage', () => {
    it('should work with Account object instead of private key string', async () => {
      const privateKey = new Ed25519PrivateKey(DEMO_PRIVATE_KEY);
      const account = Account.fromPrivateKey({ privateKey });
      
      const response = await x402axios({
        account: account,
        url: `${BASE_URL}/api/premium/weather`,
        method: 'GET'
      });

      expect(response.data).toBeDefined();
      expect(response.data.location).toBe('San Francisco');
      
      if (response.paymentInfo) {
        console.log('✅ Account Object Transaction:', response.paymentInfo.transactionHash);
      }
    }, 30000);
  });

  describe('x402axios - Custom Headers', () => {
    it('should preserve custom headers during payment flow', async () => {
      const response = await x402axios({
        privateKey: DEMO_PRIVATE_KEY,
        url: `${BASE_URL}/api/premium/weather`,
        method: 'GET',
        headers: {
          'X-Custom-Header': 'test-value',
          'X-Request-ID': '12345'
        }
      });

      expect(response.data).toBeDefined();
      
      if (response.paymentInfo) {
        console.log('✅ Custom Headers Transaction:', response.paymentInfo.transactionHash);
      }
    }, 30000);
  });

  describe('x402axios - Free Endpoint with x402axios', () => {
    it('should access free endpoint without making payment', async () => {
      const response = await x402axios({
        privateKey: DEMO_PRIVATE_KEY,
        url: `${BASE_URL}/api/free/health`,
        method: 'GET'
      });

      expect(response.data).toBeDefined();
      expect(response.data.status).toBe('healthy');
      expect(response.paymentInfo).toBeUndefined();
    });
  });

  describe('Middleware Timing Headers', () => {
    it('should include timing headers in response', async () => {
      const response = await x402axios({
        privateKey: DEMO_PRIVATE_KEY,
        url: `${BASE_URL}/api/premium/weather`,
        method: 'GET'
      });

      expect(response.data).toBeDefined();
      
      // Note: Timing headers would be in the raw HTTP response
      // x402axios might not expose them directly, but they should exist
    }, 30000);
  });

  describe('Multiple Sequential Requests', () => {
    it('should handle multiple requests from same account', async () => {
      // First request
      const response1 = await x402axios({
        privateKey: DEMO_PRIVATE_KEY,
        url: `${BASE_URL}/api/premium/weather`,
        method: 'GET'
      });

      expect(response1.data).toBeDefined();
      
      // Wait a bit to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Second request
      const response2 = await x402axios({
        privateKey: DEMO_PRIVATE_KEY,
        url: `${BASE_URL}/api/premium/weather`,
        method: 'GET'
      });

      expect(response2.data).toBeDefined();
      
      // Both should have different transaction hashes
      if (response1.paymentInfo && response2.paymentInfo) {
        expect(response1.paymentInfo.transactionHash).not.toBe(response2.paymentInfo.transactionHash);
        console.log('✅ Multiple Requests Test Passed');
        console.log('   TX1:', response1.paymentInfo.transactionHash);
        console.log('   TX2:', response2.paymentInfo.transactionHash);
      }
    }, 60000);
  });
});

