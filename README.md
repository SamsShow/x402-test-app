# x402 SDK Testing Suite

Comprehensive testing environment for the Aptos x402 payment protocol SDK.

## Overview

This project tests both seller (middleware) and buyer (x402axios) functionality of the `@adipundir/aptos-x402` SDK with real Aptos testnet transactions.

## Project Structure

```
x402-test-app/
├── middleware.ts                 # x402 payment middleware configuration
├── app/
│   ├── page.tsx                 # Interactive demo dashboard
│   ├── api/
│   │   ├── facilitator/         # Blockchain transaction submission
│   │   │   └── route.ts
│   │   ├── premium/             # Protected endpoints (require payment)
│   │   │   ├── weather/route.ts (0.01 APT)
│   │   │   └── stocks/route.ts  (0.05 APT)
│   │   ├── free/                # Public endpoints (no payment)
│   │   │   └── health/route.ts
│   │   ├── test-weather/        # Demo page server actions
│   │   │   └── route.ts
│   │   └── test-stocks/
│   │       └── route.ts
├── tests/
│   ├── setup.ts                 # Test environment setup
│   ├── unit.test.ts            # Unit tests (no blockchain)
│   ├── integration.test.ts     # Integration tests (real transactions)
│   └── error-handling.test.ts  # Error scenarios
├── test-client.ts              # Standalone test script
└── .env.local                  # Configuration (not in git)
```

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

The `.env.local` file should already be configured with:

```env
# Aptos Network Configuration
APTOS_NETWORK=testnet
APTOS_NODE_URL=https://fullnode.testnet.aptoslabs.com/v1

# Payment Recipient
PAYMENT_RECIPIENT_ADDRESS=0x3dbd1c976225cd44bcc8bafc22ea2b78ccc9a83c5b3fee9ce8a67a6220230fa1

# Facilitator URL
FACILITATOR_URL=http://localhost:3000/api/facilitator

# Demo Account (funded with testnet APT)
DEMO_PRIVATE_KEY=0x21c31d63f7719d3de90b9c14b264229db65609f11f86413cb81a7ed7fcb18f3f
DEMO_ADDRESS=0xdcbddd6c678464228dc51e78d19672a5ff09cd4530e1f45e50cf1b941108c374
NEXT_PUBLIC_DEMO_PRIVATE_KEY=0x21c31d63f7719d3de90b9c14b264229db65609f11f86413cb81a7ed7fcb18f3f
```

### 3. Verify Demo Account Balance

Check the demo account has sufficient testnet APT:
- Explorer: https://explorer.aptoslabs.com/account/0xdcbddd6c678464228dc51e78d19672a5ff09cd4530e1f45e50cf1b941108c374?network=testnet
- If needed, get free testnet tokens from: https://aptoslabs.com/testnet-faucet

## Running Tests

### Start the Development Server

**Terminal 1:**
```bash
npm run dev
```

The server will start at http://localhost:3000

### Run All Tests

**Terminal 2:**
```bash
npm test
```

### Run Specific Test Suites

```bash
# Unit tests only (fast, no blockchain)
npm run test:unit

# Integration tests (real blockchain transactions)
npm run test:integration

# Error handling tests
npm run test:errors

# Watch mode (re-run on file changes)
npm run test:watch

# UI mode (visual test runner)
npm run test:ui
```

### Run Standalone Test Client

```bash
npm run test-client
```

This runs a comprehensive test script that:
- Tests free endpoints
- Tests 402 response format
- Makes paid requests to weather API
- Makes paid requests to stocks API
- Tests POST requests
- Tests Account object usage
- Tests custom headers
- Logs all transaction hashes

## Interactive Testing

### Browser Dashboard

1. Start the dev server: `npm run dev`
2. Open http://localhost:3000
3. Use the interactive dashboard to:
   - Test free health endpoint
   - View 402 payment requirements
   - Make paid requests to weather API
   - Make paid requests to stocks API
   - See transaction hashes and blockchain links

### Manual cURL Testing

#### Test 402 Response

```bash
curl http://localhost:3000/api/premium/weather
```

Expected response:
```json
{
  "x402Version": 1,
  "accepts": [{
    "scheme": "exact",
    "network": "aptos-testnet",
    "maxAmountRequired": "1000000",
    "payTo": "0x3dbd1c976225cd44bcc8bafc22ea2b78ccc9a83c5b3fee9ce8a67a6220230fa1",
    "description": "Premium weather data with 7-day forecast",
    "resource": "http://localhost:3000/api/premium/weather"
  }]
}
```

#### Test Free Endpoint

```bash
curl http://localhost:3000/api/free/health
```

Expected: 200 OK with health data (no payment required)

## Test Coverage

### Unit Tests (10 test cases)
- ✅ Octas conversion calculations
- ✅ Network string mapping
- ✅ Environment variable validation
- ✅ Payment payload structure
- ✅ 402 response format
- ✅ Base64 encoding/decoding
- ✅ Price configuration
- ✅ HTTP method support
- ✅ URL format validation

### Integration Tests (11 test cases)
- ✅ 402 response when no payment present
- ✅ Correct payment details in 402
- ✅ Different prices for different endpoints
- ✅ Free endpoint access without payment
- ✅ x402axios weather API request (GET)
- ✅ x402axios weather API request (POST)
- ✅ x402axios stocks API request
- ✅ Account object instead of private key
- ✅ Custom headers preservation
- ✅ Free endpoint with x402axios
- ✅ Multiple sequential requests

### Error Handling Tests (14 test cases)
- ✅ Invalid private key format
- ✅ Unreachable API endpoint
- ✅ Invalid endpoint path
- ✅ Invalid X-PAYMENT header
- ✅ Malformed payment payload
- ✅ Facilitator submission failure
- ✅ Missing required fields
- ✅ Unsupported HTTP methods
- ✅ Content-Type handling
- ✅ Network mismatch detection
- ✅ Rate limiting
- ✅ Transaction replay protection
- ✅ CORS handling
- ✅ Large payload handling

## API Endpoints

### Protected Endpoints (Require Payment)

#### Weather API
- **Endpoint:** `/api/premium/weather`
- **Price:** 1,000,000 Octas (0.01 APT)
- **Methods:** GET, POST
- **Returns:** 7-day weather forecast

#### Stocks API
- **Endpoint:** `/api/premium/stocks`
- **Price:** 5,000,000 Octas (0.05 APT)
- **Methods:** GET
- **Returns:** Real-time stock market data

### Free Endpoints

#### Health Check
- **Endpoint:** `/api/free/health`
- **Price:** Free
- **Methods:** GET
- **Returns:** Service health status

### Infrastructure

#### Facilitator
- **Endpoint:** `/api/facilitator`
- **Methods:** POST
- **Purpose:** Submits signed transactions to Aptos blockchain
- **Required by:** x402 middleware for payment settlement

## Verifying Transactions

All paid requests return transaction hashes. Verify them on Aptos Explorer:

```
https://explorer.aptoslabs.com/txn/{TRANSACTION_HASH}?network=testnet
```

Example:
```
https://explorer.aptoslabs.com/txn/0xabc123.../testnet
```

You can verify:
- ✅ Transaction was successful
- ✅ Correct amount transferred (in Octas)
- ✅ Funds went to recipient address
- ✅ Transaction timestamp
- ✅ Gas fees paid

## Common Issues

### "Insufficient Balance" Error

**Problem:** Demo account doesn't have enough testnet APT

**Solution:**
1. Check balance: https://explorer.aptoslabs.com/account/0xdcbddd6c678464228dc51e78d19672a5ff09cd4530e1f45e50cf1b941108c374?network=testnet
2. Get free tokens: https://aptoslabs.com/testnet-faucet
3. Enter the demo address: `0xdcbddd6c678464228dc51e78d19672a5ff09cd4530e1f45e50cf1b941108c374`

### "Cannot reach server" Error

**Problem:** Development server not running

**Solution:**
```bash
npm run dev
```

### Tests Timeout

**Problem:** Blockchain operations are slow

**Solution:**
- Tests have 30-second timeout for blockchain operations
- Wait for testnet to respond
- Check Aptos testnet status: https://status.aptoslabs.com

### 402 Response Not Appearing

**Problem:** Middleware not configured correctly

**Solution:**
- Check `middleware.ts` exists at project root
- Verify `PAYMENT_RECIPIENT_ADDRESS` in `.env.local`
- Verify `FACILITATOR_URL` is correct
- Restart dev server

## Documentation Verification

This test suite verifies the accuracy of the x402 SDK documentation by testing:

1. ✅ All code examples compile and run
2. ✅ Environment variable names match docs
3. ✅ Octas conversion table is correct
4. ✅ HTTP method examples work (GET, POST)
5. ✅ Both Account and privateKey usage work
6. ✅ Response structure matches documentation
7. ✅ Error messages are accurate

## Test Results

After running tests, review:

1. **Test Output:** Console logs show pass/fail status
2. **Transaction Hashes:** Real blockchain transactions with links
3. **Timing Data:** How long each test takes
4. **Error Messages:** Any failures with details

## Next Steps

1. ✅ Run unit tests to verify basic functionality
2. ✅ Run integration tests to verify blockchain interaction
3. ✅ Use browser dashboard for visual verification
4. ✅ Run test-client script for detailed logging
5. ✅ Verify transactions on Aptos Explorer
6. ✅ Document any discrepancies found

## Resources

- **x402 SDK:** https://www.npmjs.com/package/@adipundir/aptos-x402
- **Aptos Docs:** https://aptos.dev
- **Aptos Explorer:** https://explorer.aptoslabs.com
- **Testnet Faucet:** https://aptoslabs.com/testnet-faucet
- **x402 Protocol Spec:** https://github.com/x402/x402

## License

MIT
