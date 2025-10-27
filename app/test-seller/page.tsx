'use client';

import { useState } from 'react';
import Link from 'next/link';

interface TestResult {
  status: number;
  data: any;
  headers?: Record<string, string>;
}

export default function TestSeller() {
  const [weatherResult, setWeatherResult] = useState<TestResult | null>(null);
  const [stocksResult, setStocksResult] = useState<TestResult | null>(null);
  const [healthResult, setHealthResult] = useState<TestResult | null>(null);
  const [loading, setLoading] = useState<string | null>(null);
  const [hasTestedWeather, setHasTestedWeather] = useState(false);
  const [hasTestedStocks, setHasTestedStocks] = useState(false);
  const [hasTestedHealth, setHasTestedHealth] = useState(false);

  const test402Response = async (
    endpoint: string, 
    setter: (result: TestResult) => void,
    setHasTested: (value: boolean) => void
  ) => {
    setLoading(endpoint);
    setHasTested(true);
    try {
      const response = await fetch(endpoint);
      const data = await response.json();
      const headers: Record<string, string> = {};
      response.headers.forEach((value, key) => {
        headers[key] = value;
      });
      
      setter({
        status: response.status,
        data,
        headers
      });
    } catch (error: any) {
      setter({
        status: 0,
        data: { error: error.message }
      });
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
          <Link href="/" className="text-blue-600 hover:underline mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            🛡️ Seller Testing - paymentMiddleware
          </h1>
          <p className="text-gray-600 mb-4">
            Test how the x402 middleware protects your API endpoints
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>Open DevTools Network Tab</strong> to see the HTTP requests and responses
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Free Endpoint */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Free Health Check
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              No payment required
            </p>
            
            <button
              onClick={() => test402Response('/api/free/health', setHealthResult, setHasTestedHealth)}
              disabled={loading !== null}
              className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors mb-4"
            >
              {loading === '/api/free/health' ? 'Testing...' : 'Test Free Endpoint'}
            </button>

            {hasTestedHealth && healthResult && (
              <div className="border rounded-lg p-4 bg-gray-50">
                <p className="text-sm font-semibold mb-2">
                  Status: <span className={healthResult.status === 200 ? 'text-green-600' : 'text-red-600'}>
                    {healthResult.status} {healthResult.status === 200 ? 'OK' : 'Error'}
                  </span>
                </p>
                <details className="text-xs">
                  <summary className="cursor-pointer font-semibold">View Response</summary>
                  <pre className="mt-2 overflow-auto">{JSON.stringify(healthResult.data, null, 2)}</pre>
                </details>
              </div>
            )}
          </div>

          {/* Weather API */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Weather API
            </h2>
            <p className="text-sm text-gray-600 mb-1">
              Price: <strong>0.01 APT</strong>
            </p>
            <p className="text-xs text-gray-500 mb-4">
              (1,000,000 Octas)
            </p>
            
            <button
              onClick={() => test402Response('/api/premium/weather', setWeatherResult, setHasTestedWeather)}
              disabled={loading !== null}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors mb-4"
            >
              {loading === '/api/premium/weather' ? 'Testing...' : 'Test 402 Response'}
            </button>

            {hasTestedWeather && weatherResult && (
              <div className="border rounded-lg p-4 bg-gray-50">
                <p className="text-sm font-semibold mb-2">
                  Status: <span className={weatherResult.status === 402 ? 'text-orange-600' : 'text-red-600'}>
                    {weatherResult.status} {weatherResult.status === 402 ? 'Payment Required' : 'Error'}
                  </span>
                </p>
                {weatherResult.data.x402Version && (
                  <div className="mb-2">
                    <p className="text-xs font-semibold text-green-600">✓ Valid 402 Response</p>
                    <p className="text-xs">Amount: {weatherResult.data.accepts[0]?.maxAmountRequired} Octas</p>
                    <p className="text-xs">Network: {weatherResult.data.accepts[0]?.network}</p>
                  </div>
                )}
                <details className="text-xs">
                  <summary className="cursor-pointer font-semibold">View Full Response</summary>
                  <pre className="mt-2 overflow-auto max-h-48">{JSON.stringify(weatherResult.data, null, 2)}</pre>
                </details>
              </div>
            )}
          </div>

          {/* Stocks API */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Stocks API
            </h2>
            <p className="text-sm text-gray-600 mb-1">
              Price: <strong>0.05 APT</strong>
            </p>
            <p className="text-xs text-gray-500 mb-4">
              (5,000,000 Octas)
            </p>
            
            <button
              onClick={() => test402Response('/api/premium/stocks', setStocksResult, setHasTestedStocks)}
              disabled={loading !== null}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors mb-4"
            >
              {loading === '/api/premium/stocks' ? 'Testing...' : 'Test 402 Response'}
            </button>

            {hasTestedStocks && stocksResult && (
              <div className="border rounded-lg p-4 bg-gray-50">
                <p className="text-sm font-semibold mb-2">
                  Status: <span className={stocksResult.status === 402 ? 'text-orange-600' : 'text-red-600'}>
                    {stocksResult.status} {stocksResult.status === 402 ? 'Payment Required' : 'Error'}
                  </span>
                </p>
                {stocksResult.data.x402Version && (
                  <div className="mb-2">
                    <p className="text-xs font-semibold text-green-600">✓ Valid 402 Response</p>
                    <p className="text-xs">Amount: {stocksResult.data.accepts[0]?.maxAmountRequired} Octas</p>
                    <p className="text-xs">Network: {stocksResult.data.accepts[0]?.network}</p>
                  </div>
                )}
                <details className="text-xs">
                  <summary className="cursor-pointer font-semibold">View Full Response</summary>
                  <pre className="mt-2 overflow-auto max-h-48">{JSON.stringify(stocksResult.data, null, 2)}</pre>
                </details>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">How Seller Testing Works</h3>
          <ol className="list-decimal list-inside space-y-2 text-gray-700 text-sm">
            <li>Your API routes are protected by <code className="bg-gray-100 px-2 py-1 rounded">paymentMiddleware</code> in <code className="bg-gray-100 px-2 py-1 rounded">middleware.ts</code></li>
            <li>When a request arrives without payment, middleware returns <strong>402 Payment Required</strong></li>
            <li>The response includes payment details: amount, recipient address, network</li>
            <li>Free endpoints (not in matcher) work normally without payment</li>
            <li>Check DevTools Network tab to see the actual HTTP 402 response</li>
          </ol>

          <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-yellow-800">
              <strong>💡 Tip:</strong> Open DevTools Network tab and watch the requests. You should see:
              <br/>• <strong>200 OK</strong> for /api/free/health
              <br/>• <strong>402 Payment Required</strong> for /api/premium/* endpoints
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

