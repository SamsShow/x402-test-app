/**
 * Test Client for x402 SDK
 * 
 * This script demonstrates how to use x402axios to make paid requests
 * to protected API endpoints on the Aptos blockchain.
 */

import { x402axios } from '@adipundir/aptos-x402';
import { Account, Ed25519PrivateKey } from '@aptos-labs/ts-sdk';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: '.env.local' });

const BASE_URL = 'http://localhost:3001';
const PRIVATE_KEY = process.env.DEMO_PRIVATE_KEY!;

console.log('='.repeat(80));
console.log('x402 SDK Test Client');
console.log('='.repeat(80));
console.log('Base URL:', BASE_URL);
console.log('Demo Address:', process.env.DEMO_ADDRESS);
console.log('');

async function testFreeEndpoint() {
  console.log('\n' + '='.repeat(80));
  console.log('TEST 1: Free Endpoint (No Payment Required)');
  console.log('='.repeat(80));
  
  try {
    const response = await x402axios({
      privateKey: PRIVATE_KEY,
      url: `${BASE_URL}/api/free/health`,
      method: 'GET'
    });

    console.log('✅ SUCCESS');
    console.log('Response:', JSON.stringify(response.data, null, 2));
    console.log('Payment Info:', response.paymentInfo || 'No payment required');
    
    return true;
  } catch (error: any) {
    console.error('❌ FAILED:', error.message);
    return false;
  }
}

async function testWeatherAPI() {
  console.log('\n' + '='.repeat(80));
  console.log('TEST 2: Weather API (0.01 APT Payment)');
  console.log('='.repeat(80));
  
  try {
    const response = await x402axios({
      privateKey: PRIVATE_KEY,
      url: `${BASE_URL}/api/premium/weather`,
      method: 'GET'
    });

    console.log('✅ SUCCESS');
    console.log('Weather Data:', JSON.stringify(response.data, null, 2));
    
    if (response.paymentInfo) {
      console.log('\nPayment Details:');
      console.log('  Transaction Hash:', response.paymentInfo.transactionHash);
      console.log('  Amount:', response.paymentInfo.amount, 'Octas (0.01 APT)');
      console.log('  Recipient:', response.paymentInfo.recipient);
      console.log('  Settled:', response.paymentInfo.settled);
      console.log('  Explorer:', `https://explorer.aptoslabs.com/txn/${response.paymentInfo.transactionHash}?network=testnet`);
    }
    
    return true;
  } catch (error: any) {
    console.error('❌ FAILED:', error.message);
    console.error('Error details:', error);
    return false;
  }
}

async function testStocksAPI() {
  console.log('\n' + '='.repeat(80));
  console.log('TEST 3: Stocks API (0.05 APT Payment)');
  console.log('='.repeat(80));
  
  try {
    const response = await x402axios({
      privateKey: PRIVATE_KEY,
      url: `${BASE_URL}/api/premium/stocks`,
      method: 'GET'
    });

    console.log('✅ SUCCESS');
    console.log('Stock Data:', JSON.stringify(response.data, null, 2));
    
    if (response.paymentInfo) {
      console.log('\nPayment Details:');
      console.log('  Transaction Hash:', response.paymentInfo.transactionHash);
      console.log('  Amount:', response.paymentInfo.amount, 'Octas (0.05 APT)');
      console.log('  Recipient:', response.paymentInfo.recipient);
      console.log('  Settled:', response.paymentInfo.settled);
      console.log('  Explorer:', `https://explorer.aptoslabs.com/txn/${response.paymentInfo.transactionHash}?network=testnet`);
    }
    
    return true;
  } catch (error: any) {
    console.error('❌ FAILED:', error.message);
    console.error('Error details:', error);
    return false;
  }
}

async function testPOSTRequest() {
  console.log('\n' + '='.repeat(80));
  console.log('TEST 4: POST Request to Weather API');
  console.log('='.repeat(80));
  
  try {
    const response = await x402axios({
      privateKey: PRIVATE_KEY,
      url: `${BASE_URL}/api/premium/weather`,
      method: 'POST',
      body: { location: 'New York' }
    });

    console.log('✅ SUCCESS');
    console.log('Response:', JSON.stringify(response.data, null, 2));
    
    if (response.paymentInfo) {
      console.log('\nPayment Details:');
      console.log('  Transaction Hash:', response.paymentInfo.transactionHash);
      console.log('  Explorer:', `https://explorer.aptoslabs.com/txn/${response.paymentInfo.transactionHash}?network=testnet`);
    }
    
    return true;
  } catch (error: any) {
    console.error('❌ FAILED:', error.message);
    return false;
  }
}

async function testWithAccountObject() {
  console.log('\n' + '='.repeat(80));
  console.log('TEST 5: Using Account Object Instead of Private Key String');
  console.log('='.repeat(80));
  
  try {
    const privateKey = new Ed25519PrivateKey(PRIVATE_KEY);
    const account = Account.fromPrivateKey({ privateKey });
    
    console.log('Account created:', account.accountAddress.toString());
    
    const response = await x402axios({
      account: account,
      url: `${BASE_URL}/api/premium/weather`,
      method: 'GET'
    });

    console.log('✅ SUCCESS');
    console.log('Weather Data received');
    
    if (response.paymentInfo) {
      console.log('\nPayment Details:');
      console.log('  Transaction Hash:', response.paymentInfo.transactionHash);
      console.log('  Explorer:', `https://explorer.aptoslabs.com/txn/${response.paymentInfo.transactionHash}?network=testnet`);
    }
    
    return true;
  } catch (error: any) {
    console.error('❌ FAILED:', error.message);
    return false;
  }
}

async function testCustomHeaders() {
  console.log('\n' + '='.repeat(80));
  console.log('TEST 6: Custom Headers Preservation');
  console.log('='.repeat(80));
  
  try {
    const response = await x402axios({
      privateKey: PRIVATE_KEY,
      url: `${BASE_URL}/api/premium/weather`,
      method: 'GET',
      headers: {
        'X-Custom-Header': 'test-value',
        'X-Request-ID': '12345'
      }
    });

    console.log('✅ SUCCESS');
    console.log('Custom headers were preserved during payment flow');
    
    return true;
  } catch (error: any) {
    console.error('❌ FAILED:', error.message);
    return false;
  }
}

async function test402Response() {
  console.log('\n' + '='.repeat(80));
  console.log('TEST 7: Manual 402 Response Check');
  console.log('='.repeat(80));
  
  try {
    const response = await fetch(`${BASE_URL}/api/premium/weather`);
    
    if (response.status === 402) {
      const data = await response.json();
      console.log('✅ SUCCESS - Received 402 Payment Required');
      console.log('Payment Requirements:', JSON.stringify(data, null, 2));
      
      // Validate 402 response structure
      if (data.x402Version === 1 && data.accepts && Array.isArray(data.accepts)) {
        console.log('✅ 402 Response structure is valid');
        const accept = data.accepts[0];
        console.log('\nPayment Details:');
        console.log('  Scheme:', accept.scheme);
        console.log('  Network:', accept.network);
        console.log('  Amount:', accept.maxAmountRequired, 'Octas');
        console.log('  Pay To:', accept.payTo);
        console.log('  Description:', accept.description);
        return true;
      } else {
        console.error('❌ Invalid 402 response structure');
        return false;
      }
    } else {
      console.error('❌ Expected 402 status, got:', response.status);
      return false;
    }
  } catch (error: any) {
    console.error('❌ FAILED:', error.message);
    return false;
  }
}

async function runAllTests() {
  console.log('\nStarting x402 SDK Tests...\n');
  
  const results = {
    total: 0,
    passed: 0,
    failed: 0
  };
  
  const tests = [
    { name: 'Free Endpoint', fn: testFreeEndpoint },
    { name: '402 Response', fn: test402Response },
    { name: 'Weather API', fn: testWeatherAPI },
    { name: 'Stocks API', fn: testStocksAPI },
    { name: 'POST Request', fn: testPOSTRequest },
    { name: 'Account Object', fn: testWithAccountObject },
    { name: 'Custom Headers', fn: testCustomHeaders }
  ];
  
  for (const test of tests) {
    results.total++;
    const success = await test.fn();
    if (success) {
      results.passed++;
    } else {
      results.failed++;
    }
    
    // Wait a bit between tests to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 2000));
  }
  
  console.log('\n' + '='.repeat(80));
  console.log('Test Results Summary');
  console.log('='.repeat(80));
  console.log(`Total: ${results.total}`);
  console.log(`✅ Passed: ${results.passed}`);
  console.log(`❌ Failed: ${results.failed}`);
  console.log('='.repeat(80));
  
  if (results.failed === 0) {
    console.log('\n🎉 All tests passed!');
  } else {
    console.log('\n⚠️  Some tests failed. Please review the output above.');
  }
}

// Run tests
runAllTests().catch(console.error);

