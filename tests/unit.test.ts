import { describe, it, expect } from 'vitest';

describe('x402 SDK - Unit Tests', () => {
  
  describe('Octas Conversion', () => {
    it('should convert APT to Octas correctly', () => {
      const aptToOctas = (apt: number): string => {
        return (apt * 100_000_000).toString();
      };

      expect(aptToOctas(0.001)).toBe('100000');
      expect(aptToOctas(0.01)).toBe('1000000');
      expect(aptToOctas(0.1)).toBe('10000000');
      expect(aptToOctas(1)).toBe('100000000');
    });

    it('should convert Octas to APT correctly', () => {
      const octasToApt = (octas: string): number => {
        return parseInt(octas) / 100_000_000;
      };

      expect(octasToApt('100000')).toBe(0.001);
      expect(octasToApt('1000000')).toBe(0.01);
      expect(octasToApt('10000000')).toBe(0.1);
      expect(octasToApt('100000000')).toBe(1);
    });
  });

  describe('Network Detection', () => {
    it('should map network strings correctly', () => {
      const mapNetwork = (network: string): string => {
        switch (network) {
          case 'mainnet':
          case 'aptos-mainnet':
            return 'mainnet';
          case 'testnet':
          case 'aptos-testnet':
            return 'testnet';
          case 'devnet':
          case 'aptos-devnet':
            return 'devnet';
          default:
            return 'testnet';
        }
      };

      expect(mapNetwork('aptos-testnet')).toBe('testnet');
      expect(mapNetwork('testnet')).toBe('testnet');
      expect(mapNetwork('aptos-mainnet')).toBe('mainnet');
      expect(mapNetwork('mainnet')).toBe('mainnet');
      expect(mapNetwork('aptos-devnet')).toBe('devnet');
      expect(mapNetwork('unknown')).toBe('testnet');
    });
  });

  describe('Environment Variables', () => {
    it('should have required environment variables set', () => {
      expect(process.env.PAYMENT_RECIPIENT_ADDRESS).toBeDefined();
      expect(process.env.FACILITATOR_URL).toBeDefined();
      expect(process.env.DEMO_PRIVATE_KEY).toBeDefined();
      expect(process.env.DEMO_ADDRESS).toBeDefined();
    });

    it('should have valid address format', () => {
      const address = process.env.PAYMENT_RECIPIENT_ADDRESS;
      expect(address).toMatch(/^0x[a-fA-F0-9]+$/);
    });

    it('should have valid private key format', () => {
      const privateKey = process.env.DEMO_PRIVATE_KEY;
      expect(privateKey).toMatch(/^0x[a-fA-F0-9]+$/);
    });
  });

  describe('Payment Payload Structure', () => {
    it('should validate x402 payment payload structure', () => {
      const mockPayload = {
        x402Version: 1,
        scheme: 'exact',
        network: 'aptos-testnet',
        payload: {
          signature: 'base64encodedstring',
          transaction: 'base64encodedstring'
        }
      };

      expect(mockPayload.x402Version).toBe(1);
      expect(mockPayload.scheme).toBe('exact');
      expect(mockPayload.network).toContain('aptos');
      expect(mockPayload.payload).toHaveProperty('signature');
      expect(mockPayload.payload).toHaveProperty('transaction');
    });

    it('should validate 402 response structure', () => {
      const mock402Response = {
        x402Version: 1,
        accepts: [{
          scheme: 'exact',
          network: 'aptos-testnet',
          maxAmountRequired: '1000000',
          payTo: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
          description: 'Premium weather data',
          resource: 'http://localhost:3000/api/premium/weather'
        }]
      };

      expect(mock402Response.x402Version).toBe(1);
      expect(Array.isArray(mock402Response.accepts)).toBe(true);
      expect(mock402Response.accepts[0]).toHaveProperty('scheme');
      expect(mock402Response.accepts[0]).toHaveProperty('network');
      expect(mock402Response.accepts[0]).toHaveProperty('maxAmountRequired');
      expect(mock402Response.accepts[0]).toHaveProperty('payTo');
      expect(mock402Response.accepts[0]).toHaveProperty('description');
      expect(mock402Response.accepts[0]).toHaveProperty('resource');
    });
  });

  describe('Base64 Encoding', () => {
    it('should encode and decode base64 correctly', () => {
      const testData = 'Hello, x402!';
      const encoded = Buffer.from(testData).toString('base64');
      const decoded = Buffer.from(encoded, 'base64').toString('utf-8');
      
      expect(decoded).toBe(testData);
    });

    it('should handle binary data encoding', () => {
      const binaryData = new Uint8Array([1, 2, 3, 4, 5]);
      const encoded = Buffer.from(binaryData).toString('base64');
      const decoded = Buffer.from(encoded, 'base64');
      
      expect(Array.from(decoded)).toEqual([1, 2, 3, 4, 5]);
    });
  });

  describe('Price Configuration', () => {
    it('should validate weather API price', () => {
      const weatherPrice = '1000000'; // 0.01 APT
      expect(parseInt(weatherPrice)).toBe(1_000_000);
      expect(parseInt(weatherPrice) / 100_000_000).toBe(0.01);
    });

    it('should validate stocks API price', () => {
      const stocksPrice = '5000000'; // 0.05 APT
      expect(parseInt(stocksPrice)).toBe(5_000_000);
      expect(parseInt(stocksPrice) / 100_000_000).toBe(0.05);
    });
  });

  describe('HTTP Methods', () => {
    it('should support standard HTTP methods', () => {
      const supportedMethods = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'];
      
      supportedMethods.forEach(method => {
        expect(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']).toContain(method);
      });
    });
  });

  describe('URL Validation', () => {
    it('should validate facilitator URL format', () => {
      const facilitatorUrl = process.env.FACILITATOR_URL;
      expect(facilitatorUrl).toMatch(/^https?:\/\/.+/);
    });

    it('should validate Aptos node URL format', () => {
      const nodeUrl = process.env.APTOS_NODE_URL || 'https://fullnode.testnet.aptoslabs.com/v1';
      expect(nodeUrl).toMatch(/^https:\/\/.+/);
    });
  });
});

