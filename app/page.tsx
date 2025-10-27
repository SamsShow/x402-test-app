'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            x402 SDK Testing Dashboard
          </h1>
          <p className="text-gray-600 mb-4">
            Test both Seller (middleware) and Buyer (x402axios) implementations
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>SDK Version:</strong> @adipundir/aptos-x402@0.1.3
            </p>
            <p className="text-sm text-blue-800">
              <strong>Network:</strong> Aptos Testnet
            </p>
            <p className="text-sm text-blue-800">
              <strong>Facilitator:</strong> https://aptos-x402.vercel.app/api/facilitator
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Seller Testing */}
          <Link href="/test-seller">
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-2xl transition-shadow cursor-pointer border-2 border-transparent hover:border-blue-500">
              <div className="text-center mb-4">
                <div className="text-6xl mb-4">🛡️</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Test as Seller
                </h2>
                <p className="text-gray-600 text-sm mb-4">
                  Server-side middleware testing
                </p>
              </div>
              
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-green-800 mb-2">What you'll test:</h3>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>✓ 402 Payment Required response</li>
                  <li>✓ Middleware configuration</li>
                  <li>✓ Different price points</li>
                  <li>✓ Free vs paid endpoints</li>
                </ul>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-xs text-blue-700">
                  <strong>Use this to:</strong> See how paymentMiddleware protects your APIs
                </p>
              </div>

              <div className="mt-4 text-center">
                <span className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold">
                  Start Seller Testing →
                </span>
              </div>
            </div>
          </Link>

          {/* Buyer Testing */}
          <Link href="/test-buyer">
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-2xl transition-shadow cursor-pointer border-2 border-transparent hover:border-purple-500">
              <div className="text-center mb-4">
                <div className="text-6xl mb-4">💳</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Test as Buyer
                </h2>
                <p className="text-gray-600 text-sm mb-4">
                  Client-side x402axios testing
                </p>
              </div>
              
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-purple-800 mb-2">What you'll test:</h3>
                <ul className="text-sm text-purple-700 space-y-1">
                  <li>✓ Automatic 402 detection</li>
                  <li>✓ Payment transaction flow</li>
                  <li>✓ Blockchain settlement</li>
                  <li>✓ Network tab inspection</li>
                </ul>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-xs text-blue-700">
                  <strong>Use this to:</strong> See how x402axios handles payments automatically
                </p>
              </div>

              <div className="mt-4 text-center">
                <span className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold">
                  Start Buyer Testing →
                </span>
              </div>
            </div>
          </Link>
        </div>

        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">📋 Testing Instructions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Seller Testing:</h4>
              <ol className="list-decimal list-inside space-y-1 text-sm text-gray-700">
                <li>Open browser DevTools (Network tab)</li>
                <li>Click "Test 402 Response"</li>
                <li>See 402 Payment Required</li>
                <li>Check payment requirements in response</li>
              </ol>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Buyer Testing:</h4>
              <ol className="list-decimal list-inside space-y-1 text-sm text-gray-700">
                <li>Open browser DevTools (Network tab)</li>
                <li>Click "Pay & Get Data"</li>
                <li>Watch: 402 → Payment → 200</li>
                <li>See transaction on Aptos Explorer</li>
              </ol>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-sm text-yellow-800">
            <strong>⚠️ Note:</strong> The buyer test uses a demo private key exposed in the browser. 
            This is ONLY for testnet demonstration. Never expose private keys in production!
          </p>
        </div>
      </div>
    </div>
  );
}
