'use client';

import { useState } from 'react';
import Link from 'next/link';

interface PaymentInfo {
  transactionHash: string;
  amount: string;
  recipient: string;
  settled: boolean;
}

interface TestResult {
  success: boolean;
  data?: any;
  paymentInfo?: PaymentInfo;
  error?: string;
}

export default function TestBuyer() {
  const [weatherResult, setWeatherResult] = useState<TestResult | null>(null);
  const [stocksResult, setStocksResult] = useState<TestResult | null>(null);
  const [loading, setLoading] = useState<string | null>(null);

  const makePaymentRequest = async (
    endpoint: string,
    setter: (result: TestResult) => void
  ) => {
    setLoading(endpoint);
    setter(null); // Clear previous result

    try {
      console.log(`[Buyer Test] Making request to ${endpoint}`);
      console.log('[Buyer Test] This calls the API route that uses x402axios');
      console.log('[Buyer Test] Watch the Network tab to see the flow!');

      // Call our API route that handles x402axios on the server
      const response = await fetch('/api/make-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ endpoint })
      });

      const result = await response.json();

      console.log('[Buyer Test] Success! Got data:', result.data);
      console.log('[Buyer Test] Payment Info:', result.paymentInfo);

      setter(result);
    } catch (error: any) {
      console.error('[Buyer Test] Error:', error);
      setter({
        success: false,
        error: error.message || 'Request failed'
      });
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
          <Link href="/" className="text-purple-600 hover:underline mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            💳 Buyer Testing - x402axios
          </h1>
          <p className="text-gray-600 mb-4">
            Test how x402axios automatically handles payments (via server API route)
          </p>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <p className="text-sm text-purple-800 mb-2">
              <strong>🔍 Open DevTools Network Tab NOW</strong>
            </p>
            <p className="text-xs text-purple-700">
              You'll see: /api/make-payment → x402axios → Payment → Data
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Weather API */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Weather API
            </h2>
            <p className="text-sm text-gray-600 mb-1">
              Price: <strong>0.01 APT</strong> (1,000,000 Octas)
            </p>
            <p className="text-xs text-gray-500 mb-4">
              Full payment flow via server API
            </p>
            
            <button
              onClick={() => makePaymentRequest(
                'http://localhost:3000/api/premium/weather',
                setWeatherResult
              )}
              disabled={loading !== null}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors mb-4"
            >
              {loading === 'http://localhost:3000/api/premium/weather' 
                ? 'Processing Payment...' 
                : 'Pay & Get Weather Data'}
            </button>

            {weatherResult && (
              <div className={`border rounded-lg p-4 ${weatherResult.success ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                {weatherResult.success ? (
                  <>
                    <p className="font-semibold text-green-800 mb-3">✅ Payment Successful!</p>
                    
                    {weatherResult.paymentInfo && (
                      <div className="mb-4 text-sm border-b border-green-200 pb-3">
                        <p className="font-semibold text-gray-800 mb-2">Payment Details:</p>
                        <p className="text-xs mb-1">
                          <strong>TX:</strong>{' '}
                          <a
                            href={`https://explorer.aptoslabs.com/txn/${weatherResult.paymentInfo.transactionHash}?network=testnet`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline break-all"
                          >
                            {weatherResult.paymentInfo.transactionHash.substring(0, 20)}...
                          </a>
                        </p>
                        <p className="text-xs">
                          <strong>Amount:</strong> {weatherResult.paymentInfo.amount} Octas (0.01 APT)
                        </p>
                        <p className="text-xs">
                          <strong>Status:</strong> {weatherResult.paymentInfo.settled ? 'Settled ✓' : 'Pending'}
                        </p>
                      </div>
                    )}
                    
                    <details className="text-xs">
                      <summary className="cursor-pointer font-semibold text-gray-800">View Weather Data</summary>
                      <pre className="mt-2 overflow-auto max-h-64 bg-white p-2 rounded">
                        {JSON.stringify(weatherResult.data, null, 2)}
                      </pre>
                    </details>
                  </>
                ) : (
                  <>
                    <p className="font-semibold text-red-800 mb-2">❌ Error</p>
                    <p className="text-sm text-red-700">{weatherResult.error || 'Request failed'}</p>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Stocks API */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Stocks API
            </h2>
            <p className="text-sm text-gray-600 mb-1">
              Price: <strong>0.05 APT</strong> (5,000,000 Octas)
            </p>
            <p className="text-xs text-gray-500 mb-4">
              Full payment flow via server API
            </p>
            
            <button
              onClick={() => makePaymentRequest(
                'http://localhost:3000/api/premium/stocks',
                setStocksResult
              )}
              disabled={loading !== null}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors mb-4"
            >
              {loading === 'http://localhost:3000/api/premium/stocks' 
                ? 'Processing Payment...' 
                : 'Pay & Get Stock Data'}
            </button>

            {stocksResult && (
              <div className={`border rounded-lg p-4 ${stocksResult.success ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                {stocksResult.success ? (
                  <>
                    <p className="font-semibold text-green-800 mb-3">✅ Payment Successful!</p>
                    
                    {stocksResult.paymentInfo && (
                      <div className="mb-4 text-sm border-b border-green-200 pb-3">
                        <p className="font-semibold text-gray-800 mb-2">Payment Details:</p>
                        <p className="text-xs mb-1">
                          <strong>TX:</strong>{' '}
                          <a
                            href={`https://explorer.aptoslabs.com/txn/${stocksResult.paymentInfo.transactionHash}?network=testnet`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline break-all"
                          >
                            {stocksResult.paymentInfo.transactionHash.substring(0, 20)}...
                          </a>
                        </p>
                        <p className="text-xs">
                          <strong>Amount:</strong> {stocksResult.paymentInfo.amount} Octas (0.05 APT)
                        </p>
                        <p className="text-xs">
                          <strong>Status:</strong> {stocksResult.paymentInfo.settled ? 'Settled ✓' : 'Pending'}
                        </p>
                      </div>
                    )}
                    
                    <details className="text-xs">
                      <summary className="cursor-pointer font-semibold text-gray-800">View Stock Data</summary>
                      <pre className="mt-2 overflow-auto max-h-64 bg-white p-2 rounded">
                        {JSON.stringify(stocksResult.data, null, 2)}
                      </pre>
                    </details>
                  </>
                ) : (
                  <>
                    <p className="font-semibold text-red-800 mb-2">❌ Error</p>
                    <p className="text-sm text-red-700">{stocksResult.error || 'Request failed'}</p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">How This Works</h3>
          <ol className="list-decimal list-inside space-y-2 text-gray-700 text-sm">
            <li>Click "Pay & Get Data" button</li>
            <li>Frontend calls <code className="bg-gray-100 px-2 py-1 rounded">/api/make-payment</code></li>
            <li>Server uses <code className="bg-gray-100 px-2 py-1 rounded">x402axios</code> to handle payment flow</li>
            <li>x402axios detects 402 → builds transaction → submits to facilitator</li>
            <li>Transaction settled on Aptos blockchain</li>
            <li>Data returned to frontend with payment details</li>
          </ol>

          <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800 mb-2">
              <strong>💡 Network Tab Inspection:</strong>
            </p>
            <p className="text-xs text-blue-700">
              Look for <code>/api/make-payment</code> request. The server then makes internal calls to the protected API.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
